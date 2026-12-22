require('dotenv').config();
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'data', 'db.json');
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET !== 'change_this_to_a_long_random_secret_in_production'
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

app.disable('x-powered-by');
app.use(express.json({ limit: '25mb' }));

// Security Headers Middleware
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'"
  );
  next();
});

// Sliding-Window Rate Limiter
function rateLimit(maxRequests, windowMs) {
  // Each mounted limiter needs its own history; Express strips the mount path from req.path.
  const rateBuckets = new Map();
  return (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    const hits = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
    if (hits.length >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
    }
    hits.push(now);
    rateBuckets.set(key, hits);
    next();
  };
}

app.use('/api/auth', rateLimit(25, 5 * 60 * 1000));
app.use('/api', rateLimit(120, 60 * 1000));
app.use(express.static(path.join(__dirname, 'public')));

function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// PBKDF2-SHA256 Password Hashing & Verification
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.pbkdf2Sync(password, Buffer.from(salt, 'hex'), 100000, 32, 'sha256').toString('hex');
  return `pbkdf2_sha256$${salt}$${derived}`;
}

function verifyPassword(password, storedHash) {
  const parts = String(storedHash || '').split('$');
  if (parts.length !== 3 || parts[0] !== 'pbkdf2_sha256') return false;
  const [, salt, expectedHex] = parts;
  const derived = crypto.pbkdf2Sync(password, Buffer.from(salt, 'hex'), 100000, 32, 'sha256');
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

// Signed HMAC-SHA256 Session Tokens
function signToken(user, sid) {
  const payloadObj = {
    sub: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    sid,
    exp: Date.now() + SESSION_TTL_MS
  };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sig}`;
}

function issueDeviceSession(db, user, userAgent = '') {
  const replaced = Boolean(user.activeSessionId);
  const sid = crypto.randomBytes(16).toString('hex');
  user.activeSessionId = sid;
  user.lastLoginAt = new Date().toISOString();
  user.lastDevice = String(userAgent || 'Browser').slice(0, 120);
  writeDB(db);
  return { token: signToken(user, sid), replaced };
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payloadB64, sig] = token.split('.', 2);
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function extractToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) return authHeader.slice(7).trim();
  const cookieHeader = req.headers.cookie || '';
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === 'acet_session') return decodeURIComponent(rest.join('='));
  }
  return null;
}

const DEFAULT_MENTOR_PROFILE = {
  id: 'mentor-acet',
  name: 'ACET Placement Mentor',
  pronouns: '',
  email: 'placement@acetcbe.edu.in',
  contactEmail: 'info@acetcbe.edu.in',
  headline: 'Training & Placement Cell · Industry & Career Mentor | Akshaya College of Engineering & Technology (Autonomous)',
  location: 'Kinathukadavu, Coimbatore, Tamil Nadu, India',
  institution: 'Akshaya College of Engineering & Technology (Autonomous)',
  connections: 0,
  followers: 0,
  publicUrl: 'www.acetcbe.edu.in',
  linkedinUrl: 'https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/',
  language: 'English',
  dashboard: { profileViews: 0, postImpressions: 0, searchAppearances: 0 },
  about:
    'ACET Training & Placement Cell works directly with faculty mentors, alumni, and industry partners to guide Akshaya College of Engineering & Technology students across Cloud, Full-Stack Software, AI/Data Science, and Core Engineering tracks.\n\n' +
    '• Career Tracks: Software Development, Cloud & DevOps, Embedded & Robotics, Data Analytics\n' +
    '• Readiness Programs: Aptitude Bootcamps, Coding Assessments, Mock Technical & HR Interviews, Resume Clinics',
  services: [
    'Career Mentoring', 'Placement Training', 'Technical Interview Prep',
    'Resume Review', 'Industry Internships', 'Cloud & Coding Workshops'
  ],
  experience: [
    {
      title: 'Training & Placement Cell Mentor',
      company: 'Akshaya College of Engineering & Technology (Autonomous)',
      type: 'Full-time',
      period: 'Present',
      location: 'Kinathukadavu, Coimbatore, Tamil Nadu, India · On-site',
      desc: 'Mentoring ACET undergraduate and postgraduate engineering cohorts through placement drives, coding labs, cloud projects, and corporate interview readiness.',
      skills: ['Placement Mentoring', 'Technical Readiness', 'Career Guidance', 'Industry Relations']
    }
  ],
  education: [
    {
      school: 'Akshaya College of Engineering & Technology (Autonomous)',
      degree: 'Approved by AICTE · Affiliated to Anna University · NAAC & NBA Accredited',
      period: 'TNEA Code: 2763',
      grade: '',
      activities: 'Coding Club, Robotics & 3D Printing Lab, Innovation & Entrepreneurship Cell'
    }
  ],
  certifications: [
    {
      name: 'Industry Readiness & Campus Placement Mentoring',
      issuer: 'ACET Centre for Excellence & Placement Cell',
      date: '2026',
      credentialUrl: 'https://www.acetcbe.edu.in/'
    }
  ],
  skills: [
    'Career Mentoring', 'Cloud Computing', 'Full-Stack Development',
    'Data Structures & Algorithms', 'DevOps & CI/CD', 'Interview Preparation', 'Project Guidance'
  ],
  connectedApps: ['LinkedIn', 'GitHub', 'NPTEL'],
  avatarUrl: '',
  bannerUrl: './images/institute.jpg',
  featuredMentor: {
    title: 'Featured Mentor & Community',
    description: 'Connect with ACET Faculty Mentors, Placement Officers, and placed alumni across top recruiters.',
    mentorName: 'ACET Placement Mentor',
    linkedinUrl: 'https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/'
  }
};

function normalizeLinkedinUrl(raw) {
  const lu = String(raw || '').trim();
  if (!lu || (!lu.startsWith('https://') && !lu.startsWith('http://'))) return '';
  try {
    const parsed = new URL(lu);
    if (parsed.hostname.toLowerCase().includes('linkedin.com') && parsed.pathname.toLowerCase().includes('/authwall')) {
      const redir = (parsed.searchParams.get('sessionRedirect') || '').trim();
      if (redir.startsWith('https://') || redir.startsWith('http://')) return redir;
    }
  } catch {}
  return lu;
}

function computeLiveUserMetrics(u, db) {
  if (!u || !db) {
    return {
      connectionsCount: 0,
      followersCount: 0,
      connectionsPreview: [],
      followersPreview: [],
      followingCount: 0,
      followingPreview: [],
      dashboard: {
        profileViews: 0,
        postImpressions: 0,
        searchAppearances: 0,
        postsCount: 0,
        totalLikes: 0,
        totalComments: 0,
        applicationsCount: 0,
        recentViewers: []
      }
    };
  }
  const users = db.users || [];
  const usersById = new Map(users.map((x) => [x.id, x]));
  const uid = u.id;
  const prof = u.profile || {};
  const storedDash = prof.dashboard || {};

  const connIds = [...new Set(u.connections || [])].filter((cid) => usersById.has(cid) && cid !== uid);
  const followingIds = [...new Set(u.following || [])].filter((fid) => usersById.has(fid) && fid !== uid);
  const explicitFollowers = users.filter((x) => x.id !== uid && (x.following || []).includes(uid)).map((x) => x.id);
  const incomingConns = users.filter((x) => x.id !== uid && (x.connections || []).includes(uid)).map((x) => x.id);
  const followerIds = [...new Set([...explicitFollowers, ...incomingConns])];

  const userBrief = (x) => {
    const xp = x.profile || {};
    return {
      id: x.id,
      name: x.name,
      role: x.role || 'student',
      branch: x.branch || 'CSE',
      designation: x.designation || '',
      headline: x.headline || '',
      avatarUrl: xp.avatarUrl || ''
    };
  };

  const connectionsPreview = connIds.map((cid) => userBrief(usersById.get(cid)));
  const followersPreview = followerIds.map((fid) => userBrief(usersById.get(fid)));
  const followingPreview = followingIds.map((fid) => userBrief(usersById.get(fid)));

  const posts = db.posts || [];
  const ownPosts = posts.filter((p) => p.ownerId === uid || (u.role === 'admin' && !p.ownerId));
  const totalLikes = ownPosts.reduce((s, p) => s + (Number(p.likes) || 0), 0);
  const totalComments = ownPosts.reduce((s, p) => s + ((p.comments || []).length), 0);
  const liveImpressions = ownPosts.reduce((s, p) => s + (Number(p.impressions) || 0) + (Number(p.likes) || 0) + ((p.comments || []).length), 0);
  const appsCount = (db.applications || []).filter((a) => a.userId === uid || a.email === u.email).length;
  const recentViewers = Array.isArray(storedDash.recentViewers) ? storedDash.recentViewers : [];
  const viewsCount = Math.max(Number(storedDash.profileViews) || 0, recentViewers.length);
  const searchCount = Number(storedDash.searchAppearances) || 0;
  const manualImp = Number(storedDash.postImpressionsOverride) || 0;
  const postImpressions = manualImp > 0 ? manualImp : liveImpressions;

  return {
    connectionsCount: connIds.length,
    followersCount: followerIds.length,
    followingCount: followingIds.length,
    connectionsPreview,
    followersPreview,
    followingPreview,
    dashboard: {
      profileViews: viewsCount,
      postImpressions,
      searchAppearances: searchCount,
      postsCount: ownPosts.length,
      totalLikes,
      totalComments,
      applicationsCount: appsCount,
      recentViewers
    }
  };
}

function applyLiveMentorMetrics(mentorProf, ownerU, db) {
  const users = db.users || [];
  const mEmail = String(mentorProf.contactEmail || '').trim().toLowerCase();
  const mPub = String(mentorProf.publicUrl || '').trim().toLowerCase();
  const matchedU = users.find(
    (x) =>
      (mEmail && String(x.email || '').trim().toLowerCase() === mEmail) ||
      (mPub && mPub.endsWith(`/in/${x.id}`))
  );
  const targetU = matchedU || ownerU;
  if (targetU) {
    const metrics = computeLiveUserMetrics(targetU, db);
    mentorProf.connections = metrics.connectionsCount;
    mentorProf.connectionsCount = metrics.connectionsCount;
    mentorProf.connectionsPreview = metrics.connectionsPreview;
    mentorProf.followers = metrics.followersCount;
    mentorProf.followersCount = metrics.followersCount;
    mentorProf.followersPreview = metrics.followersPreview;
    mentorProf.followingCount = metrics.followingCount;
    mentorProf.followingPreview = metrics.followingPreview;
    mentorProf.dashboard = metrics.dashboard;
    if (matchedU) mentorProf.linkedUserId = matchedU.id;
  } else {
    mentorProf.connections = 0;
    mentorProf.connectionsCount = 0;
    mentorProf.connectionsPreview = [];
    mentorProf.followers = 0;
    mentorProf.followersCount = 0;
    mentorProf.followersPreview = [];
    mentorProf.followingCount = 0;
    mentorProf.followingPreview = [];
    mentorProf.dashboard = {
      profileViews: 0, postImpressions: 0, searchAppearances: 0,
      postsCount: 0, totalLikes: 0, totalComments: 0, applicationsCount: 0, recentViewers: []
    };
  }
  return mentorProf;
}

function getMentorProfile(db) {
  const stored = db.mentorProfile || {};
  const merged = { ...DEFAULT_MENTOR_PROFILE };
  for (const [k, v] of Object.entries(stored)) {
    if (v !== undefined && v !== null) merged[k] = v;
  }
  merged.linkedinUrl = normalizeLinkedinUrl(merged.linkedinUrl || '');
  return applyLiveMentorMetrics(merged, null, db);
}

function getUserMentorProfile(u, db) {
  const base = getMentorProfile(db);
  if (!u) return base;
  const storedProf = u.profile || {};
  const storedM = storedProf.mentorProfile;
  const storedFm = storedProf.featuredMentor || {};
  if (storedM && typeof storedM === 'object' && String(storedM.name || '').trim()) {
    const merged = { ...base };
    for (const [k, v] of Object.entries(storedM)) {
      if (v !== undefined && v !== null) merged[k] = v;
    }
    merged.id = storedM.id || `mentor-${u.id}`;
    merged.linkedinUrl = normalizeLinkedinUrl(merged.linkedinUrl || '');
    merged.featuredMentor = Object.keys(storedFm).length ? storedFm : base.featuredMentor;
    return applyLiveMentorMetrics(merged, u, db);
  }
  const fmName = String(storedFm.mentorName || '').trim();
  if (fmName) {
    const fmLi = normalizeLinkedinUrl(storedFm.linkedinUrl || '');
    const inst = storedProf.institution || 'Akshaya College of Engineering & Technology (Autonomous)';
    const loc = storedProf.location || 'Kinathukadavu, Coimbatore, Tamil Nadu, India';
    const desc = String(storedFm.description || '').trim() || `Featured Mentor connected with ${u.name || 'ACET'}.`;
    const resM = {
      id: `mentor-${u.id}`,
      name: fmName,
      pronouns: '',
      email: '',
      contactEmail: storedProf.contactEmail || u.email || '',
      headline: `Mentor · ${inst}`,
      location: loc,
      institution: inst,
      publicUrl: fmLi ? fmLi.replace(/^https?:\/\//, '').replace(/\/+$/, '') : `acet.edu.in/in/${u.id}/mentor`,
      linkedinUrl: fmLi,
      language: 'English',
      avatarUrl: '',
      bannerUrl: './images/institute.jpg',
      about: desc,
      services: ['Career Mentoring', 'Technical Guidance', 'Project Review', 'Placement Readiness'],
      experience: [{
        title: 'Faculty / Industry Mentor',
        company: inst,
        type: 'Full-time',
        period: 'Present',
        location: loc,
        desc,
        skills: ['Mentoring', 'Career Guidance', 'Engineering Leadership']
      }],
      education: storedProf.education || [],
      certifications: [],
      skills: ['Technical Mentoring', 'Career Strategy', 'Academic & Industry Guidance'],
      connectedApps: ['LinkedIn', 'GitHub'],
      featuredMentor: storedFm
    };
    return applyLiveMentorMetrics(resM, u, db);
  }
  const merged = { ...base };
  if (Object.keys(storedFm).length) merged.featuredMentor = storedFm;
  return applyLiveMentorMetrics(merged, u, db);
}

function buildUserProfile(u, db = null) {
  const stored = u.profile || {};
  const branch = u.branch || 'CSE';
  const role = u.role || 'student';
  const isAdmin = role === 'admin';
  const isStaff = role === 'staff';
  const designation = u.designation || (isStaff ? 'Faculty / Staff' : '');
  const metrics = computeLiveUserMetrics(u, db);
  const defaultHeadline = isAdmin
    ? 'Training & Placement Cell · Akshaya College of Engineering & Technology (Autonomous)'
    : isStaff
      ? `${designation} · Dept. of ${branch} · Akshaya College of Engineering & Technology (Autonomous)`
      : `B.E./B.Tech. ${branch} · Akshaya College of Engineering & Technology`;
  return {
    id: u.id,
    name: u.name,
    role,
    pronouns: stored.pronouns || '',
    email: u.email,
    contactEmail: stored.contactEmail || u.email,
    phone: stored.phone || '',
    resumeUrl: stored.resumeUrl || '',
    resumeName: stored.resumeName || '',
    avatarUrl: stored.avatarUrl || '',
    bannerUrl: stored.bannerUrl || './images/institute.jpg',
    headline: u.headline || defaultHeadline,
    location: stored.location || 'Kinathukadavu, Coimbatore, Tamil Nadu, India',
    institution: stored.institution || 'Akshaya College of Engineering & Technology (Autonomous)',
    connections: metrics.connectionsCount,
    connectionsCount: metrics.connectionsCount,
    followers: metrics.followersCount,
    followersCount: metrics.followersCount,
    connectionsPreview: metrics.connectionsPreview,
    followersPreview: metrics.followersPreview,
    followingCount: metrics.followingCount,
    followingPreview: metrics.followingPreview,
    publicUrl: stored.publicUrl || `acet.edu.in/in/${u.id}`,
    linkedinUrl: normalizeLinkedinUrl(stored.linkedinUrl || (isAdmin ? 'https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/' : '')),
    language: stored.language || 'English',
    featuredMentor: stored.featuredMentor || DEFAULT_MENTOR_PROFILE.featuredMentor,
    dashboard: metrics.dashboard,
    about:
      stored.about ||
      (isAdmin
        ? 'Placement & Industry Cell representative connecting ACET engineers with 800+ top recruiters.'
        : isStaff
          ? `${designation} in the Department of ${branch} at Akshaya College of Engineering & Technology (TNEA 2763), mentoring engineering students in academics, research, and placement readiness.`
          : `Engineering undergraduate in ${branch} at Akshaya College of Engineering & Technology (TNEA 2763), focused on cloud architecture, software development, and placement readiness.`),
    services:
      stored.services ||
      (isAdmin
        ? ['Campus Recruitment', 'Mock Interviews', 'Career Mentoring', 'Industry Training']
        : isStaff
          ? ['Academic Mentoring', 'Project & Research Guidance', 'Technical Training', 'Placement Readiness']
          : ['Web Application Development', 'Cloud & DevOps Basics', 'Python Scripting']),
    experience:
      stored.experience ||
      (isAdmin
        ? [{
            title: 'Training & Placement Cell',
            company: 'Akshaya College of Engineering & Technology',
            type: 'Full-time',
            period: '2024 - Present',
            location: 'Coimbatore, Tamil Nadu · On-site',
            desc: 'Coordinating campus recruitment drives (Zoho, TCS, Freshworks, Nvidia), pre-placement bootcamps, and career readiness programs.',
            skills: ['Campus Hiring', 'Career Strategy', 'Technical Mentoring']
          }]
        : isStaff
          ? [{
              title: designation || `Faculty · Dept. of ${branch}`,
              company: 'Akshaya College of Engineering & Technology (Autonomous)',
              type: 'Full-time',
              period: 'Present',
              location: 'Coimbatore, Tamil Nadu · On-site',
              desc: `Teaching core ${branch} courses, guiding student capstone projects, and supporting industry-aligned skill training.`,
              skills: ['Technical Mentoring', 'Curriculum & Labs', 'Research Guidance']
            }]
          : [{
              title: `${branch} Summer Intern`,
              company: 'ACET Innovation & Cloud Lab',
              type: 'Internship',
              period: 'May 2026 - Jul 2026',
              location: 'Coimbatore, Tamil Nadu · On-site',
              desc: 'Completed hands-on internship building full-stack web services, containerized deployments with Docker, and automated CI workflows.',
              skills: ['Git', 'Docker', 'REST APIs', 'SQL']
            }]),
    education: stored.education || (
      isStaff
        ? [{
            school: 'Anna University / Akshaya College of Engineering & Technology',
            degree: `M.E. / Ph.D. (${branch})`,
            period: 'Faculty Credentials',
            grade: designation,
            activities: `Department of ${branch} · Teaching, Research & Student Mentorship`
          }]
        : [{
            school: 'Akshaya College of Engineering & Technology (An Autonomous Institution)',
            degree: `B.E. / B.Tech. ${branch}`,
            period: '2023 – 2027',
            grade: `CGPA: ${u.cgpa || 8.0}`,
            activities: 'ACET Coding & Cyber Club, Robotics & 3D Printing Lab, NSS'
          }]
    ),
    certifications: stored.certifications || [{
      name: 'Cloud & DevOps Foundations',
      issuer: 'ACET Centre for Excellence & NPTEL',
      date: '2026',
      credentialUrl: ''
    }],
    skills: stored.skills || ['Python', 'Java', 'SQL', 'Docker', 'Git', 'Cloud Computing', 'Linux'],
    connectedApps: stored.connectedApps || ['GitHub', 'Docker Hub', 'Google Cloud', 'LinkedIn']
  };
}

function sanitizeUser(u) {
  const prof = u.profile || {};
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    branch: u.branch || 'CSE',
    designation: u.designation || '',
    employeeId: u.employeeId || '',
    phone: prof.phone || '',
    resumeUrl: prof.resumeUrl || '',
    resumeName: prof.resumeName || '',
    cgpa: Number(u.cgpa) || 0,
    headline: u.headline || 'Akshaya College of Engineering & Technology · TNEA 2763',
    avatarUrl: prof.avatarUrl || '',
    bannerUrl: prof.bannerUrl || './images/institute.jpg',
    linkedinUrl: normalizeLinkedinUrl(prof.linkedinUrl || (u.role === 'admin' ? 'https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/' : '')),
    connections: Array.isArray(u.connections) ? u.connections : [],
    following: Array.isArray(u.following) ? u.following : [],
    incomingRequestIds: Array.isArray(u.connectionRequests) ? u.connectionRequests : []
  };
}

function buildNetworkPayload(cur, db) {
  const users = db.users || [];
  const usersById = new Map(users.map((u) => [u.id, u]));
  const apps = db.applications || [];
  const uid = cur ? cur.id : '';
  const curRaw = cur ? (usersById.get(uid) || cur) : null;
  const curConns = curRaw ? [...new Set(curRaw.connections || [])].filter((cid) => usersById.has(cid) && cid !== uid) : [];
  const curConnsSet = new Set(curConns);
  const curFollowingSet = curRaw ? new Set((curRaw.following || []).filter((fid) => usersById.has(fid) && fid !== uid)) : new Set();
  const incomingReqIds = curRaw
    ? [...new Set(curRaw.connectionRequests || curRaw.incomingRequestIds || [])].filter((rid) => usersById.has(rid) && rid !== uid && !curConnsSet.has(rid))
    : [];
  const incomingReqSet = new Set(incomingReqIds);
  const sentReqIds = cur
    ? users.filter((u) => u.id !== uid && !curConnsSet.has(u.id) && (u.connectionRequests || []).includes(uid)).map((u) => u.id)
    : [];
  const sentReqSet = new Set(sentReqIds);

  const briefMember = (u) => {
    const prof = u.profile || {};
    const appCount = apps.filter((a) => a.userId === u.id || a.email === u.email).length;
    const metrics = computeLiveUserMetrics(u, db);
    const isConn = curConnsSet.has(u.id);
    const isInc = incomingReqSet.has(u.id);
    const isSent = sentReqSet.has(u.id);
    const connectionStatus = isConn ? 'connected' : (isInc ? 'incoming' : (isSent ? 'pending' : 'none'));
    return {
      id: u.id,
      name: u.name,
      role: u.role,
      branch: u.branch || 'CSE',
      designation: u.designation || '',
      employeeId: u.employeeId || '',
      cgpa: Number(u.cgpa) || 0,
      headline: u.headline || `ACET ${u.branch || 'CSE'}`,
      avatarUrl: prof.avatarUrl || '',
      linkedinUrl: normalizeLinkedinUrl(prof.linkedinUrl || ''),
      appliedCount: appCount,
      connected: isConn,
      requestSent: isSent,
      requestReceived: isInc,
      connectionStatus,
      following: curFollowingSet.has(u.id),
      connectionsCount: metrics.connectionsCount,
      followersCount: metrics.followersCount
    };
  };

  return {
    users: users.filter((u) => !cur || u.id !== uid).map(briefMember),
    connectedIds: [...curConnsSet].sort(),
    followingIds: [...curFollowingSet].sort(),
    incomingRequestIds: incomingReqIds,
    sentRequestIds: sentReqIds,
    incomingRequests: incomingReqIds.map((rid) => usersById.get(rid)).filter(Boolean).map(briefMember),
    sentRequests: sentReqIds.map((sid) => usersById.get(sid)).filter(Boolean).map(briefMember)
  };
}

function createUserRecord(db, body, role = 'student') {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const branch = String(body.branch || 'CSE').trim().toUpperCase();
  const designation = String(body.designation || '').trim().slice(0, 80);
  const employeeId = String(body.employeeId || '').trim().slice(0, 40);
  const linkedinUrl = normalizeLinkedinUrl(body.linkedinUrl || '');
  const cleanRole = ['admin', 'staff', 'student'].includes(role) ? role : 'student';
  const cgpa = cleanRole === 'staff' || cleanRole === 'admin' ? 0 : Math.max(0, Math.min(10, Number(body.cgpa) || 7.5));

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, payload: { error: 'Valid name and email are required.' } };
  }
  if (password.length < 8) {
    return { status: 400, payload: { error: 'Password must be at least 8 characters.' } };
  }
  db.users = db.users || [];
  if (db.users.some((u) => u.email.toLowerCase() === email)) {
    return { status: 409, payload: { error: 'An account with this email already exists.' } };
  }

  const headline = cleanRole === 'admin'
    ? `${designation || 'Training & Placement Cell'} · Akshaya College of Engineering & Technology (Autonomous)`
    : cleanRole === 'staff'
      ? `${designation || 'Faculty / Staff'} · Dept. of ${branch} · Akshaya College of Engineering & Technology (Autonomous)`
      : `B.E./B.Tech. ${branch} · Akshaya College of Engineering & Technology`;

  const user = {
    id: 'usr-' + Date.now(),
    name,
    email,
    role: cleanRole,
    branch,
    designation: designation || (cleanRole === 'staff' ? 'Faculty / Staff' : cleanRole === 'admin' ? 'Placement Officer' : ''),
    employeeId,
    cgpa,
    headline,
    passwordHash: hashPassword(password)
  };
  if (linkedinUrl) user.profile = { linkedinUrl };
  db.users.push(user);
  writeDB(db);
  return { status: 201, user };
}

function setSessionCookie(res, token) {
  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `acet_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}${secureFlag}`
  );
}

function resolveSession(req) {
  const claims = verifyToken(extractToken(req));
  if (!claims) return { user: null, reason: 'missing_or_invalid' };
  const user = (readDB().users || []).find((u) => u.id === claims.sub);
  if (!user) return { user: null, reason: 'missing_or_invalid' };
  const activeSid = String(user.activeSessionId || '');
  const tokenSid = String(claims.sid || '');
  const a = Buffer.from(activeSid);
  const b = Buffer.from(tokenSid);
  if (!activeSid || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { user: null, reason: 'replaced' };
  }
  return { user: sanitizeUser(user), reason: null };
}

function requireAuth(req, res, next) {
  const { user, reason } = resolveSession(req);
  if (!user) {
    if (reason === 'replaced') {
      res.setHeader('Set-Cookie', 'acet_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
      return res.status(401).json({
        error: 'Signed out: this account is active on another device.',
        code: 'SESSION_REPLACED'
      });
    }
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }
  req.user = user;
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Placement Officer (admin) privileges required.' });
  }
  next();
}

// Health Check
app.get('/health', (_req, res) => {
  const hasRealKey = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'
  );
  res.json({
    status: 'ok',
    aiMode: hasRealKey ? 'gemini-live' : 'local-agent-ready',
    auth: 'hmac-sha256',
    uptime: Math.round(process.uptime())
  });
});

// Auth Endpoints
app.post('/api/auth/register', (req, res) => {
  const db = readDB();
  const reqRole = String(req.body.role || '').trim().toLowerCase() === 'staff' ? 'staff' : 'student';
  const resObj = createUserRecord(db, req.body, reqRole);
  if (resObj.status !== 201) {
    return res.status(resObj.status).json(resObj.payload);
  }
  const { token } = issueDeviceSession(db, resObj.user, req.headers['user-agent']);
  setSessionCookie(res, token);
  res.status(201).json({ user: sanitizeUser(resObj.user), token });
});

app.get('/api/users', requireAuth, requireAdmin, (_req, res) => {
  res.json((readDB().users || []).map(sanitizeUser));
});

app.post('/api/users', requireAuth, requireAdmin, (req, res) => {
  const db = readDB();
  const requestedRole = String(req.body.role || 'student').trim().toLowerCase();
  const resObj = createUserRecord(db, req.body, requestedRole);
  if (resObj.status !== 201) {
    return res.status(resObj.status).json(resObj.payload);
  }
  res.status(201).json({ message: 'User account created successfully.', user: sanitizeUser(resObj.user) });
});

app.post('/api/users/:id/reset-password', requireAuth, requireAdmin, (req, res) => {
  const newPassword = String(req.body.newPassword || '');
  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters.' });
  }
  const db = readDB();
  const target = (db.users || []).find((u) => u.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'User account not found.' });
  target.passwordHash = hashPassword(newPassword);
  if (target.id === req.user.id) {
    const { token } = issueDeviceSession(db, target, req.headers['user-agent']);
    setSessionCookie(res, token);
    return res.json({ message: `Password reset for ${target.name} (${target.email}).`, user: sanitizeUser(target), token });
  }
  target.activeSessionId = '';
  writeDB(db);
  res.json({ message: `Password reset for ${target.name} (${target.email}).`, user: sanitizeUser(target) });
});

app.delete('/api/users/:id', requireAuth, requireAdmin, (req, res) => {
  if (req.params.id === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own active admin account.' });
  }
  const db = readDB();
  const before = (db.users || []).length;
  db.users = (db.users || []).filter((u) => u.id !== req.params.id);
  if (db.users.length === before) return res.status(404).json({ error: 'User not found.' });
  const delId = req.params.id;
  for (const rem of db.users) {
    for (const key of ['connections', 'following', 'connectionRequests']) {
      if (Array.isArray(rem[key])) rem[key] = rem[key].filter((x) => x !== delId);
    }
  }
  writeDB(db);
  res.json({ deleted: req.params.id });
});

app.post('/api/auth/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const db = readDB();
  const user = (db.users || []).find((u) => u.email.toLowerCase() === email);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const { token, replaced } = issueDeviceSession(db, user, req.headers['user-agent']);
  setSessionCookie(res, token);
  res.json({ user: sanitizeUser(user), token, replacedOtherDevice: replaced });
});

app.post('/api/auth/logout', (req, res) => {
  const { user } = resolveSession(req);
  if (user) {
    const db = readDB();
    const rec = (db.users || []).find((u) => u.id === user.id);
    if (rec) {
      rec.activeSessionId = '';
      writeDB(db);
    }
  }
  res.setHeader('Set-Cookie', 'acet_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
  res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.get('/api/profile', (req, res) => {
  const { user } = resolveSession(req);
  const db = readDB();
  const targetUid = String(req.query.userId || '').trim();
  const view = String(req.query.view || '').trim();
  if (targetUid) {
    const targetU = (db.users || []).find((u) => u.id === targetUid);
    if (!targetU) return res.status(404).json({ error: 'User profile not found.' });
    const isSelf = Boolean(user && user.id === targetU.id);
    if (user && !isSelf && view !== 'mentor') {
      targetU.profile = targetU.profile || {};
      targetU.profile.dashboard = targetU.profile.dashboard || {};
      const tDash = targetU.profile.dashboard;
      const viewers = Array.isArray(tDash.recentViewers) ? [...tDash.recentViewers] : [];
      const viewerId = user ? user.id : 'guest';
      const nowIso = new Date().toISOString();
      const nowTs = Math.floor(Date.now() / 1000);
      const tsMap = tDash._lastViewerTs && typeof tDash._lastViewerTs === 'object' ? { ...tDash._lastViewerTs } : {};
      if (nowTs - Number(tsMap[viewerId] || 0) >= 60) {
        tDash.profileViews = (Number(tDash.profileViews) || 0) + 1;
        const viewerEntry = {
          id: user ? user.id : '',
          name: user ? user.name : 'ACET Visitor / Recruiter',
          role: user ? (user.role || 'student') : 'visitor',
          headline: user ? (user.headline || '') : 'External Profile Visit',
          avatarUrl: user ? (user.avatarUrl || '') : '',
          viewedAt: nowIso
        };
        const nextViewers = viewers.filter((v) => !(viewerEntry.id && v.id === viewerEntry.id));
        nextViewers.unshift(viewerEntry);
        tDash.recentViewers = nextViewers.slice(0, 12);
        tsMap[viewerId] = nowTs;
        tDash._lastViewerTs = tsMap;
        writeDB(db);
      }
    }
    const userMentor = getUserMentorProfile(targetU, db);
    if (view === 'mentor') {
      const mProf = { ...userMentor };
      if (!isSelf) {
        delete mProf.dashboard;
        mProf.email = '';
      }
      return res.json({
        profile: mProf,
        editable: isSelf,
        isOtherUser: !isSelf,
        mentorName: mProf.name,
        mentorLinkedinUrl: mProf.linkedinUrl || '',
        mentorSummary: mProf
      });
    }
    const prof = buildUserProfile(targetU, db);
    if (!isSelf) {
      delete prof.dashboard;
      prof.email = '';
    }
    return res.json({
      profile: prof,
      editable: isSelf,
      isOtherUser: !isSelf,
      mentorName: userMentor.name,
      mentorLinkedinUrl: userMentor.linkedinUrl || '',
      mentorSummary: userMentor
    });
  }
  if (user) {
    const rec = (db.users || []).find((u) => u.id === user.id);
    if (rec) {
      const userMentor = getUserMentorProfile(rec, db);
      if (view === 'mentor') {
        return res.json({
          profile: userMentor,
          editable: true,
          isOtherUser: false,
          mentorName: userMentor.name,
          mentorLinkedinUrl: userMentor.linkedinUrl || '',
          mentorSummary: userMentor
        });
      }
      return res.json({
        profile: buildUserProfile(rec, db),
        editable: true,
        isOtherUser: false,
        mentorName: userMentor.name,
        mentorLinkedinUrl: userMentor.linkedinUrl || '',
        mentorSummary: userMentor
      });
    }
  }
  const mentorProf = getMentorProfile(db);
  res.json({
    profile: mentorProf,
    editable: false,
    isOtherUser: false,
    mentorName: mentorProf.name,
    mentorLinkedinUrl: mentorProf.linkedinUrl || '',
    mentorSummary: mentorProf
  });
});

app.put('/api/profile', requireAuth, (req, res) => {
  const targetUid = String(req.query.userId || '').trim();
  if (targetUid && targetUid !== req.user.id) {
    return res.status(403).json({ error: "Read-only profile: you cannot modify another user's profile." });
  }
  const db = readDB();
  const fields = ['name', 'pronouns', 'headline', 'location', 'institution', 'contactEmail', 'phone', 'resumeUrl', 'resumeName', 'publicUrl', 'linkedinUrl', 'language', 'connections', 'followers', 'featuredMentor', 'mentorProfile', 'avatarUrl', 'bannerUrl', 'about', 'services', 'experience', 'education', 'certifications', 'skills', 'connectedApps', 'dashboard'];
  if (req.body.linkedinUrl) {
    req.body.linkedinUrl = normalizeLinkedinUrl(req.body.linkedinUrl);
  }
  if (req.body.featuredMentor && typeof req.body.featuredMentor === 'object') {
    req.body.featuredMentor.linkedinUrl = normalizeLinkedinUrl(req.body.featuredMentor.linkedinUrl || '');
  }
  if (req.body.mentorProfile && typeof req.body.mentorProfile === 'object' && req.body.mentorProfile.linkedinUrl) {
    req.body.mentorProfile.linkedinUrl = normalizeLinkedinUrl(req.body.mentorProfile.linkedinUrl);
  }

  if ('dashboard' in req.body && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only Placement Admin can edit Dashboard analytics.' });
  }
  const rec = (db.users || []).find((u) => u.id === req.user.id);
  if (!rec) return res.status(404).json({ error: 'User not found.' });
  const rawExistingDash = { ...((rec.profile && rec.profile.dashboard) || {}) };
  const prof = buildUserProfile(rec, db);
  prof.dashboard = rawExistingDash;

  if (req.query.view === 'mentor') {
    const mentor = getUserMentorProfile(rec, db);
    for (const k of fields) {
      if (k in req.body && k !== 'mentorProfile') mentor[k] = req.body[k];
    }
    mentor.linkedinUrl = normalizeLinkedinUrl(mentor.linkedinUrl || '');
    prof.mentorProfile = mentor;
    const curFm = prof.featuredMentor && typeof prof.featuredMentor === 'object' ? prof.featuredMentor : {};
    prof.featuredMentor = {
      title: curFm.title || 'Featured Mentor & Community',
      mentorName: mentor.name || curFm.mentorName || 'Mentor',
      description: mentor.about || curFm.description || '',
      linkedinUrl: mentor.linkedinUrl || curFm.linkedinUrl || ''
    };
    rec.profile = prof;
    if (req.user.role === 'admin') db.mentorProfile = mentor;
    writeDB(db);
    const updatedMentor = getUserMentorProfile(rec, db);
    return res.json({
      profile: updatedMentor,
      user: sanitizeUser(rec),
      mentorName: updatedMentor.name,
      mentorLinkedinUrl: updatedMentor.linkedinUrl || '',
      mentorSummary: updatedMentor
    });
  }

  for (const k of fields) {
    if (k in req.body) prof[k] = req.body[k];
  }
  if (req.body.mentorProfile && typeof req.body.mentorProfile === 'object') {
    const mergedM = getUserMentorProfile(rec, db);
    for (const [mk, mv] of Object.entries(req.body.mentorProfile)) {
      if (mv !== undefined && mv !== null) mergedM[mk] = mv;
    }
    mergedM.linkedinUrl = normalizeLinkedinUrl(mergedM.linkedinUrl || '');
    prof.mentorProfile = mergedM;
    const fmTitle = (prof.featuredMentor && prof.featuredMentor.title) || 'Featured Mentor & Community';
    prof.featuredMentor = {
      title: fmTitle,
      mentorName: mergedM.name || 'Mentor',
      description: mergedM.about || '',
      linkedinUrl: mergedM.linkedinUrl || ''
    };
    if (req.user.role === 'admin') db.mentorProfile = mergedM;
  } else if (req.body.featuredMentor && typeof req.body.featuredMentor === 'object') {
    const mergedM = getUserMentorProfile(rec, db);
    const fm = req.body.featuredMentor;
    if (String(fm.mentorName || '').trim()) mergedM.name = String(fm.mentorName).trim();
    if (String(fm.description || '').trim()) mergedM.about = String(fm.description).trim();
    if (fm.linkedinUrl) mergedM.linkedinUrl = normalizeLinkedinUrl(fm.linkedinUrl);
    mergedM.featuredMentor = fm;
    prof.mentorProfile = mergedM;
    if (req.user.role === 'admin') db.mentorProfile = mergedM;
  }

  if (req.body.name && String(req.body.name).trim()) {
    rec.name = String(req.body.name).trim().slice(0, 100);
  }
  if (req.body.headline && String(req.body.headline).trim()) {
    rec.headline = String(req.body.headline).trim().slice(0, 180);
  }
  if (req.body.dashboard && typeof req.body.dashboard === 'object') {
    const mergedDash = { ...rawExistingDash };
    mergedDash.profileViews = Math.max(0, Number(req.body.dashboard.profileViews) || 0);
    mergedDash.searchAppearances = Math.max(0, Number(req.body.dashboard.searchAppearances) || 0);
    const reqImp = Number(req.body.dashboard.postImpressions) || 0;
    if (reqImp > 0) mergedDash.postImpressionsOverride = reqImp;
    else delete mergedDash.postImpressionsOverride;
    prof.dashboard = mergedDash;
  } else {
    prof.dashboard = rawExistingDash;
  }
  rec.profile = prof;
  writeDB(db);
  const userMentor = getUserMentorProfile(rec, db);
  res.json({
    profile: buildUserProfile(rec, db),
    user: sanitizeUser(rec),
    mentorName: userMentor.name,
    mentorLinkedinUrl: userMentor.linkedinUrl || '',
    mentorSummary: userMentor
  });
});

// Drives Endpoints
app.get('/api/drives', (_req, res) => {
  res.json(readDB().drives || []);
});

app.post('/api/drives', requireAuth, requireAdmin, (req, res) => {
  const { company, role, package: pkg, minCgpa, branches, date, location, status, rounds } = req.body;
  if (!company || !role || !date) {
    return res.status(400).json({ error: 'company, role, and date are required.' });
  }
  const db = readDB();
  const rawLogo = String(req.body.logoUrl || '').trim();
  const safeLogo = rawLogo.startsWith('/uploads/') || rawLogo.startsWith('./images/') || rawLogo.startsWith('https://') || rawLogo.startsWith('http://') ? rawLogo : '';
  const drive = {
    id: 'drv-' + Date.now(),
    company: String(company).trim(),
    role: String(role).trim(),
    package: String(pkg || 'TBD').trim(),
    minCgpa: Math.max(0, Math.min(10, Number(minCgpa) || 6.0)),
    branches: Array.isArray(branches)
      ? branches
      : String(branches || 'CSE,IT')
          .split(',')
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean),
    date: String(date).trim(),
    location: String(location || 'Coimbatore / Hybrid').trim(),
    status: String(status || 'Open').trim(),
    rounds: String(rounds || 'Written Test -> Technical -> HR').trim(),
    logoUrl: safeLogo
  };
  db.drives.unshift(drive);
  writeDB(db);
  res.status(201).json(drive);
});

app.post('/api/apply', requireAuth, (req, res) => {
  const { driveId, name, email, branch, cgpa } = req.body;
  if (!driveId || !name || !email) {
    return res.status(400).json({ error: 'driveId, name, and email are required.' });
  }
  const db = readDB();
  const drive = db.drives.find((d) => d.id === driveId);
  if (!drive) return res.status(404).json({ error: 'Drive not found.' });

  let liUrl = String(req.body.linkedinUrl || req.user.linkedinUrl || '').trim();
  if (liUrl && !liUrl.startsWith('https://') && !liUrl.startsWith('http://')) {
    liUrl = '';
  }
  const phone = String(req.body.phone || req.user.phone || '').trim().slice(0, 30);
  if (!phone) {
    return res.status(400).json({ error: 'Contact number is required.' });
  }
  let resUrl = String(req.body.resumeUrl || req.user.resumeUrl || '').trim();
  if (resUrl && !resUrl.startsWith('/uploads/') && !resUrl.startsWith('https://') && !resUrl.startsWith('http://')) {
    resUrl = '';
  }
  const resName = String(req.body.resumeName || req.user.resumeName || '').trim().slice(0, 120);
  const entry = {
    id: 'app-' + Date.now(),
    driveId,
    company: drive.company,
    role: drive.role || '',
    package: drive.package || '',
    userId: req.user.id,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    phone,
    branch: String(branch || req.user.branch || '').toUpperCase(),
    cgpa: Math.max(0, Math.min(10, Number(cgpa) || req.user.cgpa || 0)),
    linkedinUrl: liUrl,
    resumeUrl: resUrl,
    resumeName: resName,
    status: 'Submitted',
    submittedAt: new Date().toISOString()
  };
  db.applications.push(entry);
  const uRec = (db.users || []).find((u) => u.id === req.user.id);
  if (uRec) {
    uRec.profile = uRec.profile || {};
    if (!uRec.profile.phone) uRec.profile.phone = phone;
    if (resUrl) {
      uRec.profile.resumeUrl = resUrl;
      uRec.profile.resumeName = resName;
    }
  }
  writeDB(db);
  res.status(201).json({
    message: 'Application submitted with contact number, resume & LinkedIn linked.',
    application: entry,
    links: { linkedinUrl: liUrl, resumeUrl: resUrl, applicationsPage: '/#/drives', profilePage: '/#/profile' }
  });
});

app.get('/api/network', (req, res) => {
  const { user: cur } = resolveSession(req);
  const db = readDB();
  res.json(buildNetworkPayload(cur, db));
});

app.post('/api/network/follow', requireAuth, (req, res) => {
  const targetId = String(req.body.targetUserId || '').trim();
  if (!targetId || targetId === req.user.id) {
    return res.status(400).json({ error: 'Valid application user ID required.' });
  }
  const db = readDB();
  const target = (db.users || []).find((u) => u.id === targetId);
  if (!target) return res.status(404).json({ error: 'Application user not found.' });
  const uRec = (db.users || []).find((u) => u.id === req.user.id);
  let fols = (uRec.following || []).filter((fid) => (db.users || []).some((u) => u.id === fid));
  let following = false;
  if (fols.includes(targetId)) {
    fols = fols.filter((fid) => fid !== targetId);
  } else {
    fols.push(targetId);
    following = true;
  }
  uRec.following = fols;
  writeDB(db);
  const targetMetrics = computeLiveUserMetrics(target, db);
  res.json({ following, followingIds: fols, targetFollowersCount: targetMetrics.followersCount });
});

app.post('/api/analytics/search', (req, res) => {
  const ids = (Array.isArray(req.body.matchedUserIds) ? req.body.matchedUserIds : [])
    .map((x) => String(x || '').trim())
    .filter(Boolean)
    .slice(0, 20);
  const db = readDB();
  let recorded = 0;
  for (const u of db.users || []) {
    if (ids.includes(u.id)) {
      u.profile = u.profile || {};
      u.profile.dashboard = u.profile.dashboard || {};
      u.profile.dashboard.searchAppearances = (Number(u.profile.dashboard.searchAppearances) || 0) + 1;
      recorded += 1;
    }
  }
  if (recorded) writeDB(db);
  res.json({ recorded });
});

app.post('/api/network/connect', requireAuth, (req, res) => {
  const targetId = String(req.body.targetUserId || '').trim();
  const action = String(req.body.action || '').trim().toLowerCase();
  if (!targetId || targetId === req.user.id) {
    return res.status(400).json({ error: 'Valid application user ID required.' });
  }
  const db = readDB();
  const target = (db.users || []).find((u) => u.id === targetId);
  if (!target) return res.status(404).json({ error: 'Application user not found.' });
  const uRec = (db.users || []).find((u) => u.id === req.user.id);
  const validIds = new Set((db.users || []).map((u) => u.id));
  let uConns = [...new Set(uRec.connections || [])].filter((cid) => validIds.has(cid) && cid !== uRec.id);
  let tConns = [...new Set(target.connections || [])].filter((cid) => validIds.has(cid) && cid !== targetId);
  let uReqs = [...new Set(uRec.connectionRequests || [])].filter((rid) => validIds.has(rid) && rid !== uRec.id);
  let tReqs = [...new Set(target.connectionRequests || [])].filter((rid) => validIds.has(rid) && rid !== targetId);

  const alreadyConnected = uConns.includes(targetId);
  const outgoingPending = tReqs.includes(uRec.id);
  const incomingPending = uReqs.includes(targetId);

  let status = 'none';
  let connected = false;
  if (alreadyConnected || action === 'disconnect') {
    uConns = uConns.filter((cid) => cid !== targetId);
    tConns = tConns.filter((cid) => cid !== uRec.id);
    uReqs = uReqs.filter((rid) => rid !== targetId);
    tReqs = tReqs.filter((rid) => rid !== uRec.id);
  } else if (outgoingPending) {
    if (action === 'connect') {
      status = 'pending';
    } else {
      tReqs = tReqs.filter((rid) => rid !== uRec.id);
    }
  } else if (incomingPending && action !== 'withdraw') {
    uReqs = uReqs.filter((rid) => rid !== targetId);
    tReqs = tReqs.filter((rid) => rid !== uRec.id);
    if (!uConns.includes(targetId)) uConns.push(targetId);
    if (!tConns.includes(uRec.id)) tConns.push(uRec.id);
    status = 'connected';
    connected = true;
  } else if (!['withdraw', 'ignore'].includes(action)) {
    if (!tReqs.includes(uRec.id)) tReqs.push(uRec.id);
    status = 'pending';
  }

  uRec.connections = uConns;
  target.connections = tConns;
  uRec.connectionRequests = uReqs;
  target.connectionRequests = tReqs;
  writeDB(db);
  const targetMetrics = computeLiveUserMetrics(target, db);
  const selfMetrics = computeLiveUserMetrics(uRec, db);
  res.json({
    ...buildNetworkPayload(uRec, db),
    status,
    connected,
    requestSent: status === 'pending',
    requestReceived: status === 'incoming',
    connectionsCount: selfMetrics.connectionsCount,
    targetConnectionsCount: targetMetrics.connectionsCount,
    targetFollowersCount: targetMetrics.followersCount
  });
});

app.post('/api/network/requests/respond', requireAuth, (req, res) => {
  const targetId = String(req.body.targetUserId || '').trim();
  const decision = String(req.body.decision || '').trim().toLowerCase();
  if (!targetId || targetId === req.user.id) {
    return res.status(400).json({ error: 'Valid application user ID required.' });
  }
  const db = readDB();
  const target = (db.users || []).find((u) => u.id === targetId);
  if (!target) return res.status(404).json({ error: 'Application user not found.' });
  const uRec = (db.users || []).find((u) => u.id === req.user.id);
  const validIds = new Set((db.users || []).map((u) => u.id));
  let uConns = [...new Set(uRec.connections || [])].filter((cid) => validIds.has(cid) && cid !== uRec.id);
  let tConns = [...new Set(target.connections || [])].filter((cid) => validIds.has(cid) && cid !== targetId);
  let uReqs = [...new Set(uRec.connectionRequests || [])].filter((rid) => validIds.has(rid) && rid !== uRec.id);
  let tReqs = [...new Set(target.connectionRequests || [])].filter((rid) => validIds.has(rid) && rid !== targetId);

  let status = 'none';
  let connected = false;
  if (decision === 'accept') {
    if (!uReqs.includes(targetId) && !uConns.includes(targetId)) {
      return res.status(404).json({ error: 'No pending connection request from this user.' });
    }
    uReqs = uReqs.filter((rid) => rid !== targetId);
    tReqs = tReqs.filter((rid) => rid !== uRec.id);
    if (!uConns.includes(targetId)) uConns.push(targetId);
    if (!tConns.includes(uRec.id)) tConns.push(uRec.id);
    status = 'connected';
    connected = true;
  } else if (['ignore', 'decline', 'reject'].includes(decision)) {
    uReqs = uReqs.filter((rid) => rid !== targetId);
  } else if (decision === 'withdraw') {
    tReqs = tReqs.filter((rid) => rid !== uRec.id);
  } else {
    return res.status(400).json({ error: 'Decision must be accept, ignore, or withdraw.' });
  }

  uRec.connections = uConns;
  target.connections = tConns;
  uRec.connectionRequests = uReqs;
  target.connectionRequests = tReqs;
  writeDB(db);
  const targetMetrics = computeLiveUserMetrics(target, db);
  const selfMetrics = computeLiveUserMetrics(uRec, db);
  res.json({
    ...buildNetworkPayload(uRec, db),
    decision,
    status,
    connected,
    connectionsCount: selfMetrics.connectionsCount,
    targetConnectionsCount: targetMetrics.connectionsCount,
    targetFollowersCount: targetMetrics.followersCount
  });
});

app.get('/api/applications', requireAuth, (req, res) => {
  const db = readDB();
  const usersMap = new Map((db.users || []).map((u) => [u.id, u]));
  const drivesMap = new Map((db.drives || []).map((d) => [d.id, d]));
  let apps = db.applications || [];
  if (req.user.role !== 'admin') {
    apps = apps.filter((a) => a.userId === req.user.id || a.email === req.user.email);
  }
  const enriched = apps.map((a) => {
    const drv = drivesMap.get(a.driveId) || {};
    const uRec = usersMap.get(a.userId);
    return {
      ...a,
      role: a.role || drv.role || 'Campus Role',
      package: a.package || drv.package || 'TBD',
      phone: a.phone || (uRec?.profile && uRec.profile.phone) || '',
      resumeUrl: a.resumeUrl || (uRec?.profile && uRec.profile.resumeUrl) || '',
      resumeName: a.resumeName || (uRec?.profile && uRec.profile.resumeName) || '',
      linkedinUrl: a.linkedinUrl || (uRec?.profile && uRec.profile.linkedinUrl) || req.user.linkedinUrl || ''
    };
  });
  res.json(enriched);
});

app.post('/api/eligibility', (req, res) => {
  const cgpa = Number(req.body.cgpa) || 0;
  const branch = String(req.body.branch || '').trim().toUpperCase();
  const matches = (readDB().drives || []).filter(
    (d) => cgpa >= d.minCgpa && (!branch || d.branches.includes(branch))
  );
  res.json({ cgpa, branch, eligibleCount: matches.length, drives: matches });
});

// LinkedIn Feed Endpoints
app.get('/api/posts', (_req, res) => {
  const db = readDB();
  const usersList = db.users || [];
  const byId = new Map(usersList.map((u) => [u.id, u]));
  const byName = new Map(usersList.filter((u) => u.name).map((u) => [u.name.trim().toLowerCase(), u]));
  const posts = (db.posts || []).map((p) => {
    const owner = byId.get(p.ownerId) || byName.get(String(p.author || '').trim().toLowerCase());
    if (!owner) return p;
    return {
      ...p,
      ownerId: owner.id,
      avatarUrl: p.avatarUrl || owner.profile?.avatarUrl || ''
    };
  });
  res.json(posts);
});

app.get('/api/posts/deleted', requireAuth, (req, res) => {
  const db = readDB();
  const umap = new Map((db.users || []).map((u) => [u.id, u.profile?.avatarUrl || '']));
  const deleted = db.deletedPosts || [];
  const filtered = req.user.role === 'admin'
    ? deleted
    : deleted.filter((p) => p.ownerId === req.user.id || p.author === req.user.name);
  res.json(filtered.map((p) => (
    !p.avatarUrl && p.ownerId && umap.has(p.ownerId) ? { ...p, avatarUrl: umap.get(p.ownerId) } : p
  )));
});

app.post('/api/upload', requireAuth, (req, res) => {
  const rawKind = String(req.body.kind || '').toLowerCase();
  const kind = ['project', 'resume', 'video', 'document', 'drive_logo'].includes(rawKind) ? rawKind : 'image';
  if (kind === 'drive_logo' && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Placement Officer (admin) privileges required to upload drive logos.' });
  }
  const origName = path.basename(String(req.body.filename || 'file'));
  const ext = path.extname(origName).toLowerCase();
  const allowed =
    kind === 'image' || kind === 'drive_logo'
      ? new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'])
      : kind === 'video'
        ? new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogg'])
        : kind === 'document'
          ? new Set(['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.txt', '.md', '.csv'])
          : kind === 'resume'
            ? new Set(['.pdf', '.doc', '.docx', '.txt', '.rtf'])
            : new Set(['.pdf', '.zip', '.rar', '.pptx', '.ppt', '.docx', '.doc', '.txt', '.md', '.csv', '.json', '.py', '.js', '.html', '.css']);
  if (!allowed.has(ext)) {
    return res.status(400).json({ error: `Unsupported ${kind} file type (${ext || 'none'}).` });
  }
  let rawB64 = String(req.body.dataBase64 || '');
  if (rawB64.startsWith('data:') && rawB64.includes(',')) {
    rawB64 = rawB64.split(',', 2)[1];
  }
  const fileBuf = Buffer.from(rawB64, 'base64');
  if (!fileBuf.length || fileBuf.length > 16 * 1024 * 1024) {
    return res.status(400).json({ error: 'File must be non-empty and under 16 MB.' });
  }
  const uploadsDir = path.join(__dirname, 'public', 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  const safeName = `${kind}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  fs.writeFileSync(path.join(uploadsDir, safeName), fileBuf);
  res.status(201).json({
    url: `/uploads/${safeName}`,
    filename: origName.replace(/[^A-Za-z0-9._-]/g, '_'),
    size: fileBuf.length,
    kind
  });
});

app.post('/api/posts', requireAuth, (req, res) => {
  const { category, text, image, project: rawProj } = req.body;
  if (!text || !String(text).trim()) {
    return res.status(400).json({ error: 'text is required.' });
  }
  let project = null;
  if (rawProj && typeof rawProj === 'object' && String(rawProj.title || '').trim()) {
    const safeUrl = (u, allowUpload = false) => {
      const s = String(u || '').trim();
      if (s.startsWith('https://') || s.startsWith('http://')) return s;
      if (allowUpload && s.startsWith('/uploads/')) return s;
      return '';
    };
    project = {
      title: String(rawProj.title || '').trim().slice(0, 120),
      techStack: String(rawProj.techStack || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 10),
      repoUrl: safeUrl(rawProj.repoUrl),
      liveUrl: safeUrl(rawProj.liveUrl),
      fileUrl: safeUrl(rawProj.fileUrl, true),
      fileName: String(rawProj.fileName || '').trim().slice(0, 120),
      fileSize: Number(rawProj.fileSize) || 0
    };
  }
  const db = readDB();
  db.posts = db.posts || [];
  const post = {
    id: 'post-' + Date.now(),
    ownerId: req.user.id,
    author: req.user.name,
    headline: req.user.headline,
    category: String(category || 'Updates').trim(),
    time: String(req.body.scheduleLabel || '').trim() || 'Just now',
    text: String(text).trim(),
    image: String(image || '').trim(),
    likes: 0,
    impressions: 0,
    comments: []
  };
  if (req.body.video && typeof req.body.video === 'object' && String(req.body.video.url || '').startsWith('/uploads/')) {
    post.video = {
      url: req.body.video.url,
      name: String(req.body.video.name || 'Video').slice(0, 120),
      size: Number(req.body.video.size) || 0
    };
  }
  if (req.body.document && typeof req.body.document === 'object' && String(req.body.document.url || '').startsWith('/uploads/')) {
    post.document = {
      url: req.body.document.url,
      name: String(req.body.document.name || 'Document').slice(0, 120),
      size: Number(req.body.document.size) || 0
    };
  }
  if (req.body.celebration && typeof req.body.celebration === 'object' && String(req.body.celebration.label || '').trim()) {
    post.celebration = { label: String(req.body.celebration.label).trim().slice(0, 80) };
  }
  if (req.body.poll && typeof req.body.poll === 'object' && String(req.body.poll.question || '').trim()) {
    const opts = (Array.isArray(req.body.poll.options) ? req.body.poll.options : [])
      .map((o) => ({ label: String(typeof o === 'object' ? o.label : o || '').trim().slice(0, 80), votes: 0 }))
      .filter((o) => o.label)
      .slice(0, 4);
    if (opts.length >= 2) {
      post.poll = { question: String(req.body.poll.question).trim().slice(0, 140), options: opts };
    }
  }
  if (project) post.project = project;
  db.posts.unshift(post);
  writeDB(db);
  res.status(201).json(post);
});

app.post('/api/posts/:id/vote', requireAuth, (req, res) => {
  const db = readDB();
  const post = (db.posts || []).find((p) => p.id === req.params.id);
  if (!post || !post.poll || !Array.isArray(post.poll.options)) {
    return res.status(404).json({ error: 'Post poll not found.' });
  }
  const idx = Number(req.body.optionIndex);
  if (!Number.isInteger(idx) || idx < 0 || idx >= post.poll.options.length) {
    return res.status(400).json({ error: 'Invalid poll option.' });
  }
  post.poll.options[idx].votes = (Number(post.poll.options[idx].votes) || 0) + 1;
  writeDB(db);
  res.json(post);
});

app.put('/api/posts/:id', requireAuth, (req, res) => {
  const db = readDB();
  const post = (db.posts || []).find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  if (req.user.role !== 'admin' && post.ownerId !== req.user.id && post.author !== req.user.name) {
    return res.status(403).json({ error: 'You can only edit your own posts.' });
  }
  if (req.body.text && String(req.body.text).trim()) post.text = String(req.body.text).trim();
  if (req.body.category && String(req.body.category).trim()) post.category = String(req.body.category).trim();
  if ('image' in req.body) post.image = String(req.body.image || '').trim();
  if ('video' in req.body) post.video = req.body.video;
  if ('document' in req.body) post.document = req.body.document;
  if ('celebration' in req.body) post.celebration = req.body.celebration;
  if ('poll' in req.body) post.poll = req.body.poll;
  if ('project' in req.body) post.project = req.body.project;
  writeDB(db);
  res.json(post);
});

app.post('/api/posts/:id/restore', requireAuth, (req, res) => {
  const db = readDB();
  const deleted = db.deletedPosts || [];
  const target = deleted.find((p) => p.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Removed post not found in Trash.' });
  if (req.user.role !== 'admin' && target.ownerId !== req.user.id && target.author !== req.user.name) {
    return res.status(403).json({ error: 'You can only recover your own posts.' });
  }
  db.deletedPosts = deleted.filter((p) => p.id !== req.params.id);
  const { deletedAt, deletedBy, deletedById, ...restored } = target;
  restored.recoveredAt = new Date().toISOString();
  db.posts = db.posts || [];
  db.posts.unshift(restored);
  writeDB(db);
  res.json({ restored });
});

app.post('/api/posts/:id/like', requireAuth, (req, res) => {
  const db = readDB();
  const post = (db.posts || []).find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  const likedBy = Array.isArray(post.likedBy) ? [...post.likedBy] : [];
  const uid = req.user.id;
  const idx = likedBy.indexOf(uid);
  if (idx >= 0) {
    likedBy.splice(idx, 1);
    post.likes = Math.max(0, (Number(post.likes) || 0) - 1);
  } else {
    likedBy.push(uid);
    post.likes = (Number(post.likes) || 0) + 1;
  }
  post.likedBy = likedBy;
  writeDB(db);
  res.json(post);
});

// Assign IDs once, including archived posts so restoring a post preserves its threads.
function ensureCommentIds() {
  const db = readDB();
  let changed = false;
  for (const post of [...(db.posts || []), ...(db.deletedPosts || [])]) {
    const ids = new Set();
    for (const comment of post.comments || []) {
      if (!comment.id || ids.has(comment.id)) {
        comment.id = crypto.randomUUID();
        changed = true;
      }
      ids.add(comment.id);
    }
  }
  if (changed) writeDB(db);
}
ensureCommentIds();

app.post('/api/posts/:id/comment', requireAuth, (req, res) => {
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  if (!text) return res.status(400).json({ error: 'comment text is required.' });
  const db = readDB();
  const post = (db.posts || []).find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  post.comments = post.comments || [];
  const parentId = req.body.parentId;
  if (parentId != null && !post.comments.some(c => c.id === parentId)) {
    return res.status(404).json({ error: 'Parent comment not found.' });
  }
  post.comments.push({
    id: crypto.randomUUID(),
    ...(parentId ? { parentId } : {}),
    userId: req.user.id,
    user: req.user.name,
    text,
    createdAt: new Date().toISOString()
  });
  writeDB(db);
  res.status(201).json(post);
});

function changeComment(req, res) {
  const db = readDB();
  const post = (db.posts || []).find(p => p.id === req.params.id);
  const comments = post?.comments || [];
  const index = comments.findIndex(c => c.id === req.params.commentId);
  if (index < 0) return res.status(404).json({ error: 'Comment not found.' });
  const comment = comments[index];
  const author = comment.userId === req.user.id;
  const canModerate = post.ownerId === req.user.id || req.user.role === 'admin';
  if (!author && !(req.method === 'DELETE' && canModerate)) {
    return res.status(403).json({ error: 'You cannot change this comment.' });
  }
  if (req.method === 'DELETE') {
    // Promote direct replies one level; descendants keep their existing IDs and links.
    for (const reply of comments) {
      if (reply.parentId !== comment.id) continue;
      if (comment.parentId) reply.parentId = comment.parentId;
      else delete reply.parentId;
    }
    comments.splice(index, 1);
  } else {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!text) return res.status(400).json({ error: 'Comment text is required.' });
    comment.text = text;
    comment.editedAt = new Date().toISOString();
  }
  writeDB(db);
  res.json(post);
}
app.patch('/api/posts/:id/comment/:commentId', requireAuth, changeComment);
app.delete('/api/posts/:id/comment/:commentId', requireAuth, changeComment);

// AI Agent Endpoints
function localAgentReply(message, drives, agent, studentProfile) {
  const q = message.toLowerCase();
  const cgpa = Number(studentProfile?.cgpa) || 0;
  const branch = String(studentProfile?.branch || '').trim().toUpperCase();
  const agentHeader = agent ? `[${agent.name} · ${agent.role}]\n` : '';

  if (q.includes('acet') || q.includes('college') || q.includes('tnea') || q.includes('address') || q.includes('contact') || q.includes('naac') || q.includes('nba') || q.includes('department') || q.includes('programme')) {
    return (
      agentHeader +
      'Akshaya College of Engineering and Technology (ACET), Kinathukadavu, Coimbatore - 642109\n' +
      '• Status: An Autonomous Institution (Estd. 2009) | TNEA Code: 2763\n' +
      '• Accreditation: NAAC & NBA (CSE, ECE, Civil, Mechatronics) | AICTE | Anna University\n' +
      '• Programmes: 9 UG (AI&DS, CSBS, CSE, CSE Cyber Security, ECE, EEE, MECH, Mechatronics, Civil) & 2 Ph.D. (ECE, Mechatronics)\n' +
      '• Placement Highlights: 800+ Companies | 5,000+ Offers | ₹18 LPA Highest (2025–26) | ₹10 LPA International\n' +
      '• Contact: info@acetcbe.edu.in | 04259-242570 -74 | https://www.acetcbe.edu.in'
    );
  }
  if (q.includes('drive') || q.includes('company') || q.includes('job') || q.includes('upcoming')) {
    return (
      agentHeader +
      'Currently listed drives:\n' +
      drives
        .map(
          (d) =>
            `• ${d.company} — ${d.role} (${d.package}) | Min CGPA: ${d.minCgpa} | Date: ${d.date} | Status: ${d.status}`
        )
        .join('\n')
    );
  }
  if (q.includes('interview') || q.includes('prep') || q.includes('mock') || q.includes('zoho') || q.includes('freshworks') || q.includes('tcs') || (agent && agent.id === 'agt-interviewer')) {
    return (
      agentHeader +
      'Interview & Mock Prep Roadmap:\n' +
      '1. Aptitude & SQL queries (Joins, Indexing, Normalization)\n' +
      '2. Core CS: OOP, DBMS, OS, Computer Networks & DSA (Arrays, Trees, DP)\n' +
      '3. Cloud & DevOps: Linux CLI, Git, Docker, REST APIs\n' +
      '4. Mock Question: Explain your flagship project architecture end-to-end.'
    );
  }
  if (q.includes('cgpa') || q.includes('eligib')) {
    const m = q.match(/(\d+(\.\d+)?)/);
    const checkCgpa = m ? parseFloat(m[1]) : cgpa;
    if (checkCgpa > 0) {
      const ok = drives.filter((d) => checkCgpa >= d.minCgpa && (!branch || d.branches.includes(branch)));
      return ok.length
        ? `${agentHeader}With CGPA ${checkCgpa}${branch ? ` (${branch})` : ''}, you are eligible for: ${ok.map((d) => `${d.company} (${d.package})`).join(', ')}.`
        : `${agentHeader}No current drives match CGPA ${checkCgpa}${branch ? ` for ${branch}` : ''}.`;
    }
    return agentHeader + 'Share your CGPA (e.g., "Eligible for 7.5 CGPA?") or update your profile.';
  }
  return (
    agentHeader +
    `Ready to help you, ${studentProfile?.name || 'ACET Member'}! Ask about live drives (${drives.length} open), CGPA eligibility, mock interviews, or ACET TNEA 2763 details.`
  );
}

app.get('/api/agents', (_req, res) => {
  res.json(readDB().agents || []);
});

app.post('/api/agents', requireAuth, (req, res) => {
  const { name, role, focus, systemPrompt } = req.body;
  if (!name || !systemPrompt) {
    return res.status(400).json({ error: 'name and systemPrompt are required.' });
  }
  const db = readDB();
  db.agents = db.agents || [];
  const agent = {
    id: 'agt-' + Date.now(),
    ownerId: req.user.id,
    name: String(name).trim(),
    role: String(role || 'Custom AI Placement Agent').trim(),
    badge: 'Custom',
    focus: String(focus || 'Personalized Guidance').trim(),
    systemPrompt: String(systemPrompt).trim(),
    createdAt: new Date().toISOString()
  };
  db.agents.unshift(agent);
  writeDB(db);
  res.status(201).json(agent);
});

app.delete('/api/agents/:id', requireAuth, (req, res) => {
  const db = readDB();
  const target = (db.agents || []).find((a) => a.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Agent not found.' });
  if (target.badge !== 'Custom' || (target.ownerId && target.ownerId !== req.user.id && req.user.role !== 'admin')) {
    return res.status(403).json({ error: 'You cannot delete this agent.' });
  }
  db.agents = db.agents.filter((a) => a.id !== req.params.id);
  writeDB(db);
  res.json({ deleted: req.params.id });
});

app.delete('/api/drives/:id', requireAuth, requireAdmin, (req, res) => {
  const db = readDB();
  const before = (db.drives || []).length;
  db.drives = (db.drives || []).filter((d) => d.id !== req.params.id);
  if (db.drives.length === before) return res.status(404).json({ error: 'Drive not found.' });
  writeDB(db);
  res.json({ deleted: req.params.id });
});

app.put('/api/drives/:id', requireAuth, requireAdmin, (req, res) => {
  const db = readDB();
  const drive = (db.drives || []).find((d) => d.id === req.params.id);
  if (!drive) return res.status(404).json({ error: 'Drive not found.' });
  for (const k of ['company', 'role', 'package', 'date', 'location', 'status', 'rounds']) {
    if (req.body[k] && String(req.body[k]).trim()) drive[k] = String(req.body[k]).trim();
  }
  if ('minCgpa' in req.body) {
    drive.minCgpa = Math.max(0, Math.min(10, Number(req.body.minCgpa) || 6.0));
  }
  if ('branches' in req.body) {
    const br = req.body.branches;
    drive.branches = Array.isArray(br) ? br : String(br || '').split(',').map((s) => s.trim().toUpperCase()).filter(Boolean);
  }
  if ('logoUrl' in req.body) {
    const rawLogo = String(req.body.logoUrl || '').trim();
    drive.logoUrl = rawLogo.startsWith('/uploads/') || rawLogo.startsWith('./images/') || rawLogo.startsWith('https://') || rawLogo.startsWith('http://') ? rawLogo : '';
  }
  writeDB(db);
  res.json(drive);
});

function updateApplicationStatusHandler(req, res) {
  const status = String(req.body.status || '').trim();
  const allowed = ['Submitted', 'Shortlisted', 'Interviewing', 'Selected', 'Rejected'];
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid application status.' });
  const db = readDB();
  const appItem = (db.applications || []).find((a) => a.id === req.params.id);
  if (!appItem) return res.status(404).json({ error: 'Application not found.' });
  appItem.status = status;
  writeDB(db);
  res.json(appItem);
}
app.patch('/api/applications/:id', requireAuth, requireAdmin, updateApplicationStatusHandler);
app.put('/api/applications/:id', requireAuth, requireAdmin, updateApplicationStatusHandler);

function handleSearch(req, res) {
  const q = String((req.query && req.query.q) || (req.body && req.body.q) || '').trim().toLowerCase();
  const { user: cur } = resolveSession(req);
  const db = readDB();
  const drives = (db.drives || []).filter(
    (d) => !q || `${d.company} ${d.role} ${d.location} ${(d.branches || []).join(' ')}`.toLowerCase().includes(q)
  );
  const posts = (db.posts || []).filter(
    (p) => !q || `${p.author} ${p.text} ${p.category} ${p.project?.title || ''}`.toLowerCase().includes(q)
  );
  const agents = (db.agents || []).filter(
    (a) => !q || `${a.name} ${a.role} ${a.focus}`.toLowerCase().includes(q)
  );
  const users = (db.users || [])
    .filter((u) => !q || `${u.name} ${u.branch} ${u.role} ${u.headline}`.toLowerCase().includes(q))
    .map((u) => ({
      id: u.id,
      name: u.name,
      role: u.role,
      branch: u.branch || 'CSE',
      headline: u.headline || '',
      linkedinUrl: (u.profile && u.profile.linkedinUrl) || ''
    }));
  let applications = [];
  if (cur) {
    let allApps = db.applications || [];
    if (cur.role !== 'admin') {
      allApps = allApps.filter((a) => a.userId === cur.id || a.email === cur.email);
    }
    applications = allApps.filter(
      (a) => !q || `${a.company} ${a.role || ''} ${a.name} ${a.branch} ${a.status || ''}`.toLowerCase().includes(q)
    );
  }
  res.json({ query: q, drives, posts, agents, users, applications });
}
app.get('/api/search', handleSearch);
app.post('/api/search', handleSearch);

app.get('/api/inquiries', requireAuth, requireAdmin, (_req, res) => {
  res.json(readDB().inquiries || []);
});

app.delete('/api/applications/:id', requireAuth, (req, res) => {
  const db = readDB();
  const target = (db.applications || []).find((a) => a.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Application not found.' });
  if (req.user.role !== 'admin' && target.userId !== req.user.id && target.email !== req.user.email) {
    return res.status(403).json({ error: 'Only Placement Admin or the applicant can remove this application.' });
  }
  db.applications = db.applications.filter((a) => a.id !== req.params.id);
  writeDB(db);
  res.json({ deleted: req.params.id });
});

app.delete('/api/posts/:id', requireAuth, (req, res) => {
  const db = readDB();
  const permanent = ['1', 'true', 'yes'].includes(String(req.query.permanent || '').toLowerCase());
  if (permanent) {
    const deleted = db.deletedPosts || [];
    const target = deleted.find((p) => p.id === req.params.id);
    if (!target) return res.status(404).json({ error: 'Removed post not found in Trash.' });
    if (req.user.role !== 'admin' && target.ownerId !== req.user.id && target.author !== req.user.name) {
      return res.status(403).json({ error: 'You can only permanently delete your own posts.' });
    }
    db.deletedPosts = deleted.filter((p) => p.id !== req.params.id);
    writeDB(db);
    return res.json({ deleted: req.params.id, permanent: true });
  }
  const target = (db.posts || []).find((p) => p.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Post not found.' });
  if (req.user.role !== 'admin' && target.ownerId !== req.user.id && target.author !== req.user.name) {
    return res.status(403).json({ error: 'You can only remove your own posts.' });
  }
  db.posts = (db.posts || []).filter((p) => p.id !== req.params.id);
  const archived = {
    ...target,
    deletedAt: new Date().toISOString(),
    deletedBy: req.user.name,
    deletedById: req.user.id
  };
  db.deletedPosts = db.deletedPosts || [];
  db.deletedPosts.unshift(archived);
  writeDB(db);
  res.json({ deleted: req.params.id, softDeleted: true, deletedPost: archived });
});

app.post('/api/inquiries', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const phone = String(req.body.phone || '').trim();
  const subject = String(req.body.subject || 'Admissions / Placement Inquiry').trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid name and email are required.' });
  }
  const db = readDB();
  db.inquiries = db.inquiries || [];
  const entry = { id: 'inq-' + Date.now(), name, email, phone, subject, createdAt: new Date().toISOString() };
  db.inquiries.unshift(entry);
  writeDB(db);
  res.status(201).json({ message: 'Thank you! ACET Admissions & Placement team will contact you shortly.', inquiry: entry });
});

app.post('/api/chat', async (req, res) => {
  const authUser = (() => {
    const claims = verifyToken(extractToken(req));
    if (!claims) return null;
    const u = (readDB().users || []).find((x) => x.id === claims.sub);
    return u ? sanitizeUser(u) : null;
  })();
  const message = String(req.body.message || '').trim();
  if (!message) return res.status(400).json({ error: 'message is required.' });
  const db = readDB();
  const drives = db.drives || [];
  const agents = db.agents || [];
  const agent = agents.find((a) => a.id === req.body.agentId) || agents[0] || null;
  const studentProfile = req.body.studentProfile || authUser || { name: 'Visitor', branch: '', cgpa: 0 };
  const apiKey = req.body.apiKey || process.env.GEMINI_API_KEY;
  const hasRealKey = Boolean(apiKey && apiKey !== 'your_gemini_api_key_here');

  if (!hasRealKey) {
    return res.json({
      mode: 'local-agent',
      agentName: agent ? agent.name : 'ACET AI Agent',
      reply: localAgentReply(message, drives, agent, studentProfile)
    });
  }

  try {
    const context = `${agent ? agent.systemPrompt : 'You are the official ACET College Placement & Career AI Agent.'}
User: ${JSON.stringify(authUser || { role: 'guest' })}
Student profile: ${JSON.stringify(studentProfile)}
Live placement drives JSON: ${JSON.stringify(drives)}
Question: ${message}`;

    const apiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: context }] }] })
      }
    );
    if (!apiRes.ok) throw new Error(`HTTP ${apiRes.status}`);
    const data = await apiRes.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || localAgentReply(message, drives, agent, studentProfile);
    res.json({ mode: 'gemini-live', agentName: agent ? agent.name : 'Gemini Agent', reply });
  } catch (err) {
    res.json({
      mode: 'local-agent-fallback',
      agentName: agent ? agent.name : 'ACET AI Agent',
      reply: localAgentReply(message, drives, agent, studentProfile)
    });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ACET Connect Secure Portal running on port ${PORT}`);
});
