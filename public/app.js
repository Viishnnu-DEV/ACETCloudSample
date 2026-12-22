const IC = {
  search: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  home: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M23 9v2h-2v7a3 3 0 0 1-3 3h-4v-6h-4v6H6a3 3 0 0 1-3-3v-7H1V9l11-7 11 7Z"/></svg>',
  network: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 16v6H3v-6a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3Zm5.5-3A3.5 3.5 0 1 0 14 9.5a3.5 3.5 0 0 0 3.5 3.5Zm1 2h-2a2.5 2.5 0 0 0-2.5 2.5V22h7v-4.5a2.5 2.5 0 0 0-2.5-2.5ZM7.5 2A4.5 4.5 0 1 0 12 6.5 4.5 4.5 0 0 0 7.5 2Z"/></svg>',
  jobs: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M17 6V5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v1H2v4a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6h-5ZM9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1H9V5Zm10 9a4 4 0 0 0 3-1.38V17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-4.38A4 4 0 0 0 5 14h14Z"/></svg>',
  msg: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M16 4H8a7 7 0 0 0 0 14h4v4l8.16-5.39A6.78 6.78 0 0 0 23 11a7 7 0 0 0-7-7Zm-8 8.25A1.25 1.25 0 1 1 9.25 11 1.25 1.25 0 0 1 8 12.25Zm4 0A1.25 1.25 0 1 1 13.25 11 1.25 1.25 0 0 1 12 12.25Zm4 0A1.25 1.25 0 1 1 17.25 11 1.25 1.25 0 0 1 16 12.25Z"/></svg>',
  edu: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm0 14.18L5 13.36V17c0 2.21 3.13 4 7 4s7-1.79 7-4v-3.64l-7 3.82Z"/></svg>',
  campus: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M4 21V9l8-5 8 5v12h-5v-6H9v6H4Zm7-10h2V9h-2v2Z"/></svg>',
  bell: '<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 19h-8.28a2 2 0 1 1-3.44 0H2v-1a4.52 4.52 0 0 1 1.17-2.83l1-1.17h15.7l1 1.17A4.42 4.42 0 0 1 22 18v1ZM18.21 7.44A6.27 6.27 0 0 0 12 2a6.27 6.27 0 0 0-6.21 5.44L5 13h14l-.79-5.56Z"/></svg>',
  moon: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>',
  sun: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  plus: '<svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>',
  photo: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="#378fe9"><path d="M19 4H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm1 13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1.5l4.29-4.29a1 1 0 0 1 1.42 0L14 15.5l2.29-2.29a1 1 0 0 1 1.42 0L20 15.5V17Zm-4.5-6.5A1.5 1.5 0 1 1 17 9a1.5 1.5 0 0 1-1.5 1.5Z"/></svg>',
  briefcaseSm: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="#a872e8"><path d="M17 6V5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v1H2v4a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6h-5ZM9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1H9V5Zm10 9a4 4 0 0 0 3-1.38V17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-4.38A4 4 0 0 0 5 14h14Z"/></svg>',
  spark: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="#057642"><path d="m12 2 2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2Z"/></svg>',
  like: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>',
  comment: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  repost: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  bookmark: '<svg class="ic" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
  pin: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>',
  verified: '<svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="#0a66c2"><path d="M12 2 15.09 4.26 18.88 4.29 20.11 7.89 23 10.22 21.82 13.86 23 17.5 20.11 19.83 18.88 23.43 15.09 23.46 12 25.72 8.91 23.46 5.12 23.43 3.89 19.83 1 17.5 2.18 13.86 1 10.22 3.89 7.89 5.12 4.29 8.91 4.26 12 2Z" transform="scale(0.85) translate(2,2)"/><path d="m9 12 2 2 4-4" stroke="#fff" stroke-width="2.2" fill="none"/></svg>',
  send: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  shield: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm-1 13-3.5-3.5 1.41-1.41L11 12.17l4.59-4.59L17 9l-6 6Z"/></svg>',
  code: '<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c37d16" stroke-width="2.1"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
  file: '<svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
  user: '<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5Z"/></svg>',
  award: '<svg class="ic" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0a66c2" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  edit: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  trash: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>'
};

function canManagePost(p) {
  return Boolean(currentUser && p && (currentUser.role === 'admin' || p.ownerId === currentUser.id || p.author === currentUser.name));
}

const ACET_PROGRAMMES = [
  { type: 'ug', code: 'AI&DS', title: 'B.Tech. Artificial Intelligence & Data Science', badge: 'UG', desc: 'Machine learning, deep learning, big data & generative AI.' },
  { type: 'ug', code: 'CSBS', title: 'B.Tech. Computer Science & Business Systems', badge: 'UG', desc: 'Computer science combined with enterprise product analytics.' },
  { type: 'ug', code: 'CSE', title: 'B.E. Computer Science & Engineering', badge: 'NBA Accredited', desc: 'Full-stack cloud engineering, systems & algorithms.' },
  { type: 'ug', code: 'CSE-CYBER', title: 'B.E. CSE (Cyber Security)', badge: 'UG', desc: 'Network defense, cryptography & cloud security.' },
  { type: 'ug', code: 'ECE', title: 'B.E. Electronics & Communication Engg.', badge: 'NBA Accredited', desc: 'VLSI, embedded IoT, signal processing & wireless.' },
  { type: 'ug', code: 'EEE', title: 'B.E. Electrical & Electronics Engg.', badge: 'UG', desc: 'Smart grids, power electronics & EV drive systems.' },
  { type: 'ug', code: 'MECH', title: 'B.E. Mechanical Engineering', badge: 'UG', desc: 'CAD/CAM, thermal systems & automotive manufacturing.' },
  { type: 'ug', code: 'MCT', title: 'B.E. Mechatronics Engineering', badge: 'NBA Accredited', desc: 'Robotics, industrial PLC automation & smart sensors.' },
  { type: 'ug', code: 'CIVIL', title: 'B.E. Civil Engineering', badge: 'NBA Accredited', desc: 'Structural design, smart infrastructure & green building.' },
  { type: 'phd', code: 'Ph.D. ECE', title: 'Ph.D. Electronics & Communication Engg.', badge: 'Research', desc: 'Doctoral research in VLSI, RF & embedded AI hardware.' },
  { type: 'phd', code: 'Ph.D. MCT', title: 'Ph.D. Mechatronics Engineering', badge: 'Research', desc: 'Doctoral research in robotics & autonomous systems.' }
];

const CAMPUS_GALLERY = [
  { img: './images/institute.jpg', title: 'Main Academic & Wind-Energy Campus', sub: 'Kinathukadavu, Coimbatore – 642 109' },
  { img: './images/campus.jpg', title: 'Green Campus & Innovation Block', sub: 'Solar-powered sustainable engineering campus' },
  { img: './images/library.jpg', title: 'Central Library & Digital Hub', sub: 'NPTEL, IIT Bombay Spoken Tutorial & journals' },
  { img: './images/auditorium.jpg', title: 'Seminar Hall & Tech Conclaves', sub: 'NC-DIGITECHS, guest lectures & symposiums' },
  { img: './images/sports.jpg', title: 'Sports Complex & Student Life', sub: 'Athletics, NCC, NSS & cultural clubs' },
  { img: './images/transport.jpg', title: 'Campus Transport Fleet', sub: 'Dedicated bus connectivity across Coimbatore & Pollachi' }
];

let networkUsers = [];

const HERO_SLIDES = [
  { src: './images/institute.jpg', cap: 'Akshaya College of Engineering & Technology — Kinathukadavu, Coimbatore' },
  { src: './images/placement-highlights.png', cap: '2025–26 Placement Highlights — ₹18 LPA Highest · 111 Placements · 75+ Recruiters' },
  { src: './images/placement-banner.jpg', cap: 'Training & Placement Cell — Mock Interviews & Corporate Readiness' },
  { src: './images/autonomous.webp', cap: 'Conferred Autonomous Status by UGC & Anna University · NAAC & NBA Accredited' }
];

let campusPoll = {
  question: 'Which ACET pre-placement bootcamp should we host this Friday?',
  votedIdx: null,
  options: [
    { label: 'Zoho System Design & C/Java Coding', votes: 64 },
    { label: 'TCS NQT Aptitude & SQL Mastery', votes: 49 },
    { label: 'Cloud, Docker & GitHub Portfolio Workshop', votes: 52 }
  ]
};

let currentUser = null;
let allDrives = [];
let allPosts = [];
let deletedPosts = [];
let lastRemovedPost = null;
let allAgents = [];
let allApplications = [];
let adminUsers = [];
let adminInquiries = [];
let adminTab = 'applications';
let adminUserFilter = 'all';
let networkRoleFilter = 'all';
let modalUserFilter = 'all';
let cachedModalUsers = [];
let adminStatusMsg = '';
let selectedJobId = null;
let profileData = null;
let profileEditable = false;
let profileIsOther = false;
let profileView = 'default';
let viewedUserId = '';
let profileLoadSeq = 0;
let currentMentorName = 'ACET Placement Mentor';
let currentMentorLinkedin = '';
let currentMentorSummary = null;

function cleanLinkedinUrl(raw) {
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
let searchFullPage = false;
let profileActivityTab = 'posts';
let openCommentPostIds = new Set();
let collapsedCommentPostIds = new Set();
let activeEditSection = '';
let activeEditIndex = -1;
let editingPostId = null;
let editingDriveId = null;
let notifications = [];
let chatMessages = [
  { role: 'bot', text: 'Welcome to the ACET Gen AI Placement Agent. Ask about live placement drives, CGPA eligibility, technical interview prep, or build a custom AI agent in Studio.' }
];

let currentPage = 'feed';
let feedFilter = 'all';
let drivesViewMode = 'all';
let progFilter = 'all';
let searchQuery = '';
let followingIds = new Set();
let searchTrackTimer = null;
let lastTrackedSearchKey = '';
let activeAgentId = 'agt-placement';
let connectedApiKey = sessionStorage.getItem('acet_gemini_key') || '';
let agentConnectionStatus = 'Connected (ACET Career Engine)';
let heroSlideIdx = 0;

function loadStoredArray(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function saveStatePrefs() {
  try {
    localStorage.setItem('acet_liked', JSON.stringify([...likedIds]));
    localStorage.setItem('acet_saved', JSON.stringify([...savedIds]));
    localStorage.setItem('acet_following', JSON.stringify([...followingAuthors]));
    if (campusPoll.votedIdx !== null) localStorage.setItem('acet_poll_vote', String(campusPoll.votedIdx));
  } catch {}
}

let studentProfile = {
  name: 'Akshaya College of Engineering & Technology',
  email: '',
  role: 'public',
  headline: 'An Autonomous Institution · Kinathukadavu, Coimbatore · TNEA 2763',
  branch: 'CSE',
  cgpa: 8.4,
  linkedinUrl: 'https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/'
};
let likedIds = new Set(loadStoredArray('acet_liked', []));
let savedIds = new Set(loadStoredArray('acet_saved', []));
let followingAuthors = new Set(loadStoredArray('acet_following', ['ACET Training & Placement Cell']));
let connectedIds = new Set();
let sentRequestIds = new Set();
let incomingRequestIds = new Set();
let incomingRequests = [];
let sentRequests = [];
let networkRequestsTab = 'incoming';
let appliedDriveIds = new Set();

const storedPollVote = localStorage.getItem('acet_poll_vote');
if (storedPollVote !== null && campusPoll.options[Number(storedPollVote)]) {
  campusPoll.votedIdx = Number(storedPollVote);
}

function authHeaders(extra = {}) {
  const token = sessionStorage.getItem('acet_token');
  return token ? { ...extra, Authorization: `Bearer ${token}` } : extra;
}

async function apiFetch(url, options = {}) {
  const headers = authHeaders(options.headers || {});
  const res = await fetch(url, { ...options, headers });
  if (res.status === 401) {
    sessionStorage.removeItem('acet_token');
    let replaced = false;
    try {
      const errData = await res.clone().json();
      replaced = errData?.code === 'SESSION_REPLACED';
    } catch {}
    window.location.href = replaced ? '/login.html?reason=another_device' : '/login.html';
    throw new Error('Unauthorized');
  }
  return res;
}

async function verifyActiveSession() {
  if (!currentUser) return;
  try {
    const res = await fetch('/api/auth/me', { headers: authHeaders() });
    if (res.status === 401) {
      sessionStorage.removeItem('acet_token');
      let replaced = false;
      try {
        const d = await res.json();
        replaced = d?.code === 'SESSION_REPLACED';
      } catch {}
      window.location.href = replaced ? '/login.html?reason=another_device' : '/login.html';
      return;
    }
    if (res.ok) {
      await refreshNetworkState(true);
    }
  } catch {}
}

function requireSignedIn() {
  if (currentUser) return true;
  window.location.href = '/login.html';
  return false;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsAttr(str) {
  return escapeHtml(String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
}

function isDriveEligible(drive) {
  const cgpa = Number(studentProfile.cgpa) || 0;
  const branch = String(studentProfile.branch || '').trim().toUpperCase();
  const branches = (drive.branches || []).map((b) => String(b).toUpperCase());
  return cgpa >= drive.minCgpa && (!branch || branches.includes(branch));
}

function getActiveAgent() {
  return allAgents.find((a) => a.id === activeAgentId) || allAgents[0];
}

function mountTopIcons() {
  document.getElementById('icoSearch').innerHTML = IC.search;
  document.getElementById('navIcoFeed').innerHTML = IC.home;
  document.getElementById('navIcoNetwork').innerHTML = IC.network;
  document.getElementById('navIcoJobs').innerHTML = IC.jobs;
  document.getElementById('navIcoMsg').innerHTML = IC.msg;
  document.getElementById('navIcoEdu').innerHTML = IC.edu;
  document.getElementById('navIcoCampus').innerHTML = IC.campus;
  const profIco = document.getElementById('navIcoProfile');
  if (profIco) profIco.innerHTML = IC.user;
  const adminIco = document.getElementById('navIcoAdmin');
  if (adminIco) adminIco.innerHTML = IC.shield;
  document.getElementById('icoBell').innerHTML = IC.bell;
  document.getElementById('icoTheme').innerHTML = IC.moon;
  document.getElementById('icoPlus').innerHTML = IC.plus;
}

function toggleTheme() {
  const dark = document.body.classList.toggle('theme-dark');
  document.getElementById('icoTheme').innerHTML = dark ? IC.sun : IC.moon;
}

let readNotifIds = new Set();
let dismissedNotifIds = new Set();
try {
  const parsed = JSON.parse(localStorage.getItem('acet_read_notifs') || sessionStorage.getItem('acet_read_notifs') || '[]');
  if (Array.isArray(parsed)) readNotifIds = new Set(parsed);
  const dis = JSON.parse(localStorage.getItem('acet_dismissed_notifs') || sessionStorage.getItem('acet_dismissed_notifs') || '[]');
  if (Array.isArray(dis)) dismissedNotifIds = new Set(dis);
} catch {}

function saveReadNotifs() {
  try { localStorage.setItem('acet_read_notifs', JSON.stringify([...readNotifIds])); } catch {}
}

function saveDismissedNotifs() {
  try { localStorage.setItem('acet_dismissed_notifs', JSON.stringify([...dismissedNotifIds])); } catch {}
}

function updateNotifBadge() {
  const badge = document.getElementById('notifCount');
  const unreadCount = notifications.filter((n) => !n.read).length;
  if (badge) {
    badge.textContent = unreadCount;
    badge.style.display = unreadCount ? 'grid' : 'none';
  }
  const meta = document.getElementById('notifHeaderMeta');
  if (meta) {
    if (!notifications.length) {
      meta.textContent = 'Cleared';
      meta.className = 'badge';
    } else {
      meta.textContent = unreadCount ? `${unreadCount} unread` : 'All read';
      meta.className = unreadCount ? 'badge' : 'badge green';
    }
  }
  const markBtn = document.getElementById('markAllNotifsBtn');
  if (markBtn) {
    markBtn.textContent = unreadCount ? 'Mark all read' : 'All read ✓';
    markBtn.disabled = unreadCount === 0;
    markBtn.style.opacity = unreadCount ? '1' : '0.6';
  }
  const clearBtn = document.getElementById('clearNotifsBtn');
  if (clearBtn) {
    clearBtn.disabled = notifications.length === 0;
    clearBtn.style.opacity = notifications.length ? '1' : '0.5';
  }
}

function buildNotifications() {
  const custom = notifications.filter((n) => n && n.isCustom && !dismissedNotifIds.has(n.id));
  const list = [];
  if (currentUser && incomingRequests.length) {
    incomingRequests.forEach((reqUser) => {
      const id = `connreq:${reqUser.id}`;
      if (dismissedNotifIds.has(id)) return;
      const roleSub = reqUser.designation || (reqUser.role === 'staff' ? 'Faculty' : reqUser.role === 'admin' ? 'Placement Cell' : 'Student');
      list.push({
        id,
        type: 'connreq',
        reqUserId: reqUser.id,
        title: `Connection Request: ${reqUser.name}`,
        detail: `${roleSub} · ${reqUser.branch || 'ACET'} wants to connect with you.`,
        route: 'network',
        targetId: reqUser.id,
        read: readNotifIds.has(id)
      });
    });
  }
  list.push(...custom);
  allDrives.slice(0, 3).forEach((d) => {
    const id = `drv:${d.id}`;
    if (dismissedNotifIds.has(id)) return;
    list.push({
      id,
      title: `${d.company} — ${d.role}`,
      detail: `${d.package} · Drive date: ${d.date}`,
      route: 'drives',
      targetId: d.id,
      read: readNotifIds.has(id)
    });
  });
  if (allPosts[0]) {
    const p = allPosts[0];
    const id = `post:${p.id}`;
    if (!dismissedNotifIds.has(id)) {
      list.push({
        id,
        title: `${p.author} posted in ${p.category || 'Feed'}`,
        detail: `${String(p.text || '').slice(0, 90)}${String(p.text || '').length > 90 ? '...' : ''}`,
        route: 'feed',
        targetId: p.id,
        read: readNotifIds.has(id)
      });
    }
  }
  if (currentUser && allApplications.length) {
    const id = `apps:${allApplications.length}`;
    if (!dismissedNotifIds.has(id)) {
      list.push({
        id,
        title: currentUser.role === 'admin' ? `${allApplications.length} Student Application(s)` : `${allApplications.length} Active Application(s)`,
        detail: 'Click to review submitted drive applications & status updates.',
        route: currentUser.role === 'admin' ? 'admin' : 'drives',
        targetId: '',
        read: readNotifIds.has(id)
      });
    }
  }
  notifications = list;
  updateNotifBadge();
  const pop = document.getElementById('notifPop');
  if (pop && pop.classList.contains('open')) renderNotifsList();
}

function renderNotifsList() {
  const box = document.getElementById('notifList');
  if (!box) return;
  updateNotifBadge();
  box.innerHTML = notifications.length
    ? notifications.map((n, idx) => `
      <div class="notif-row">
        <button type="button" class="notif-item ${n.read ? '' : 'unread'}" onclick="openNotificationItem(${idx}, event)">
          <span class="notif-dot ${n.read ? 'read' : ''}"></span>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.35rem;">
              <span style="font-size:0.79rem; font-weight:${n.read ? '600' : '700'}; line-height:1.35;">${escapeHtml(n.title || '')}</span>
              <span style="font-size:0.65rem; font-weight:700; color:${n.read ? 'var(--muted)' : 'var(--primary)'}; flex-shrink:0;">${n.read ? 'Read' : 'New'}</span>
            </div>
            ${n.detail ? `<div style="font-size:0.74rem; color:var(--muted); margin-top:2px; line-height:1.38;">${escapeHtml(n.detail)}</div>` : ''}
            ${n.type === 'connreq' && n.reqUserId ? `
              <div class="notif-req-actions" onclick="event.stopPropagation()">
                <span role="button" tabindex="0" class="btn btn-primary btn-compact" onclick="event.stopPropagation(); respondConnectionRequest('${escapeHtml(n.reqUserId)}', 'accept')">${IC.check} Accept</span>
                <span role="button" tabindex="0" class="btn btn-ghost btn-compact" onclick="event.stopPropagation(); respondConnectionRequest('${escapeHtml(n.reqUserId)}', 'ignore')">Ignore</span>
              </div>
            ` : ''}
          </div>
          <span style="font-size:0.74rem; color:var(--primary); font-weight:700; flex-shrink:0;">→</span>
        </button>
        <button type="button" class="notif-clear-btn" title="Remove notification" onclick="dismissNotifItem(${idx}, event)">${IC.trash} Remove</button>
      </div>
    `).join('')
    : '<div style="color:var(--muted); font-size:0.78rem; padding:0.75rem 0.25rem; text-align:center;">No new notifications.</div>';
}

function dismissNotifItem(idx, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  const n = notifications[idx];
  if (!n) return;
  if (n.id) {
    dismissedNotifIds.add(n.id);
    saveDismissedNotifs();
  }
  notifications.splice(idx, 1);
  updateNotifBadge();
  renderNotifsList();
}

function clearAllNotifs(ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  notifications.forEach((n) => {
    if (n && n.id) dismissedNotifIds.add(n.id);
  });
  notifications = [];
  saveDismissedNotifs();
  updateNotifBadge();
  renderNotifsList();
}

function openNotificationItem(idx, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  const n = notifications[idx];
  if (!n) return;
  n.read = true;
  if (n.id) {
    readNotifIds.add(n.id);
    saveReadNotifs();
  }
  updateNotifBadge();
  closeNotifs();
  if (n.route === 'drives') {
    if (n.targetId) selectedJobId = n.targetId;
    navigateTo('drives');
  } else if (n.route === 'feed') {
    if (n.targetId) openPostFromActivity(n.targetId);
    else navigateTo('feed');
  } else if (n.route === 'admin') {
    adminTab = 'applications';
    navigateTo('admin');
  } else if (n.route) {
    navigateTo(n.route);
  }
}

function markAllNotifsRead(ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  notifications.forEach((n) => {
    n.read = true;
    if (n.id) readNotifIds.add(n.id);
  });
  saveReadNotifs();
  updateNotifBadge();
  renderNotifsList();
}

function closeNotifs(ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  const pop = document.getElementById('notifPop');
  if (pop) pop.classList.remove('open');
}

function toggleNotifs(ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  const pop = document.getElementById('notifPop');
  if (!pop) return;
  const open = pop.classList.toggle('open');
  if (open) {
    if (!notifications.length && dismissedNotifIds.size === 0) buildNotifications();
    renderNotifsList();
  }
}

function pushNotif(text, route = 'feed', targetId = '') {
  const item = typeof text === 'object' && text !== null ? text : {
    id: `custom:${Date.now()}:${Math.random().toString(36).slice(2, 6)}`,
    title: String(text || 'Notification'),
    detail: '',
    route,
    targetId,
    read: false,
    isCustom: true
  };
  notifications.unshift(item);
  updateNotifBadge();
  const pop = document.getElementById('notifPop');
  if (pop && pop.classList.contains('open')) renderNotifsList();
}

async function logoutUser() {
  try { await fetch('/api/auth/logout', { method: 'POST', headers: authHeaders() }); } catch {}
  sessionStorage.removeItem('acet_token');
  window.location.href = '/login.html';
}

function getTargetProfileHash() {
  if (profileView === 'user-mentor' && viewedUserId) return `#/user/${encodeURIComponent(viewedUserId)}/mentor`;
  if (profileView === 'user' && viewedUserId) return `#/user/${encodeURIComponent(viewedUserId)}`;
  if (profileView === 'mentor') return '#/mentor';
  return '#/profile';
}

function updateNavHighlight() {
  const navPage = (currentPage === 'profile' && (profileView === 'user' || profileView === 'user-mentor')) ? 'network' : currentPage;
  document.querySelectorAll('.nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.page === navPage));
}

function openMyProfile() {
  const targetView = currentUser ? 'default' : 'mentor';
  const changed = !profileData || profileIsOther || profileView !== targetView;
  profileView = targetView;
  viewedUserId = '';
  profileIsOther = false;
  if (changed) profileData = null;
  navigateTo('profile');
  if (!changed) loadProfileData(targetView);
}

function handleRouteHash(rawHash) {
  const clean = String(rawHash || '').replace(/^#\/?/, '');
  if (clean.startsWith('user/')) {
    const rest = clean.slice(5);
    if (rest.endsWith('/mentor')) {
      const uid = decodeURIComponent(rest.slice(0, -7));
      if (uid) {
        viewUserMentor(uid);
        return;
      }
    }
    const uid = decodeURIComponent(rest);
    if (uid) {
      viewUserProfile(uid);
      return;
    }
  }
  if (clean === 'mentor') {
    switchProfileView('mentor', true);
    return;
  }
  if (clean === 'profile') {
    openMyProfile();
    return;
  }
  navigateTo(clean || 'feed');
}

function navigateTo(page) {
  const valid = ['feed', 'drives', 'network', 'ai-agent', 'programmes', 'campus', 'profile', 'admin'];
  currentPage = valid.includes(page) ? page : 'feed';
  if (currentPage === 'profile' && !['user', 'user-mentor', 'mentor'].includes(profileView)) {
    profileView = currentUser ? 'default' : 'mentor';
    viewedUserId = '';
  }
  const targetHash = currentPage === 'profile' ? getTargetProfileHash() : `#/${currentPage}`;
  if (location.hash !== targetHash) history.replaceState(null, '', targetHash);
  updateNavHighlight();
  renderCurrentPage();
  if (currentPage === 'profile' && !profileData) {
    loadProfileData(profileView, viewedUserId);
  }
  if (currentPage === 'admin' && currentUser?.role === 'admin' && !adminUsers.length) {
    loadAdminData();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', () => {
  const target = currentPage === 'profile' ? getTargetProfileHash() : `#/${currentPage}`;
  if (location.hash !== target) handleRouteHash(location.hash);
});

function scheduleSearchAnalytics(q) {
  if (!q || q.length < 2) return;
  const key = q.trim().toLowerCase();
  if (key === lastTrackedSearchKey) return;
  clearTimeout(searchTrackTimer);
  searchTrackTimer = setTimeout(async () => {
    const { usrMatches } = collectSearchMatches(key);
    const ids = usrMatches.map((u) => u.id).filter(Boolean);
    if (!ids.length) return;
    lastTrackedSearchKey = key;
    try {
      await fetch('/api/analytics/search', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ matchedUserIds: ids })
      });
      if (currentPage === 'profile') loadProfileData(profileView, viewedUserId);
    } catch {}
  }, 650);
}

function onSearchInput() {
  const inp = document.getElementById('globalSearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchQuery = (inp ? inp.value : '').trim().toLowerCase();
  if (clearBtn) clearBtn.style.display = searchQuery ? 'block' : 'none';
  if (!searchQuery) searchFullPage = false;
  renderSearchDropdown();
  scheduleSearchAnalytics(searchQuery);
  if (searchFullPage || ['feed', 'drives', 'network', 'programmes', 'campus', 'ai-agent'].includes(currentPage)) {
    renderCurrentPage();
  }
}

function onSearchFocus() {
  if (searchQuery) renderSearchDropdown();
}

function onSearchKey(e) {
  if (e.key === 'Escape') {
    closeSearchDropdown();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    searchFullPage = true;
    closeSearchDropdown();
    renderCurrentPage();
  }
}

function closeSearchDropdown() {
  const dd = document.getElementById('searchDropdown');
  if (dd) dd.classList.remove('open');
}

function collectSearchMatches(q) {
  const selfList = currentUser ? [{ ...currentUser, isSelf: true, appliedCount: allApplications.length }] : [];
  const allSearchUsers = [...networkUsers, ...selfList];
  const usrMatches = allSearchUsers.filter((u) =>
    `${u.name} ${u.branch} ${u.role} ${u.headline}`.toLowerCase().includes(q)
  );
  const mentorName = (profileData?.featuredMentor?.mentorName || 'ACET Placement Mentor');
  const mentorMatch = `${mentorName} ${profileData?.featuredMentor?.description || ''} mentor faculty`.toLowerCase().includes(q)
    ? [{ name: mentorName }]
    : [];
  const drvMatches = allDrives.filter((d) =>
    `${d.company} ${d.role} ${d.location} ${d.package} ${(d.branches || []).join(' ')}`.toLowerCase().includes(q)
  );
  const appMatches = allApplications.filter((a) =>
    `${a.company} ${a.role || ''} ${a.name} ${a.branch} ${a.status || ''}`.toLowerCase().includes(q)
  );
  const postMatches = allPosts.filter((p) =>
    `${p.author} ${p.text} ${p.category} ${p.project?.title || ''} ${(p.project?.techStack || []).join(' ')}`.toLowerCase().includes(q)
  );
  const agtMatches = allAgents.filter((a) =>
    `${a.name} ${a.role} ${a.focus}`.toLowerCase().includes(q)
  );
  const progMatches = ACET_PROGRAMMES.filter((p) =>
    `${p.code} ${p.title} ${p.desc} ${p.badge}`.toLowerCase().includes(q)
  );
  const campMatches = CAMPUS_GALLERY.filter((g) =>
    `${g.title} ${g.sub}`.toLowerCase().includes(q)
  );
  const total = usrMatches.length + mentorMatch.length + drvMatches.length + appMatches.length + postMatches.length + agtMatches.length + progMatches.length + campMatches.length;
  return { usrMatches, mentorMatch, drvMatches, appMatches, postMatches, agtMatches, progMatches, campMatches, total };
}

function renderSearchDropdown() {
  const dd = document.getElementById('searchDropdown');
  if (!dd) return;
  const q = searchQuery;
  if (!q) { dd.classList.remove('open'); dd.innerHTML = ''; return; }

  const { usrMatches, mentorMatch, drvMatches, appMatches, postMatches, agtMatches, progMatches, campMatches, total } = collectSearchMatches(q);

  dd.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.2rem 0.45rem 0.45rem; border-bottom:1px solid var(--border); margin-bottom:0.35rem;">
      <span style="font-size:0.74rem; color:var(--muted); font-weight:600;">${total} match(es) across ACET</span>
      <button type="button" class="btn btn-ghost" style="padding:0.15rem 0.5rem; font-size:0.71rem;" onclick="searchFullPage=true; closeSearchDropdown(); renderCurrentPage()">Show all</button>
    </div>
    ${total === 0 ? `<div style="padding:0.65rem; font-size:0.8rem; color:var(--muted);">No matches for “${escapeHtml(q)}”.</div>` : ''}
    ${mentorMatch.map((m) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); switchProfileView('mentor')">
        <span><span class="badge gold">Mentor</span> <strong>${escapeHtml(m.name)}</strong></span>
        <span style="color:var(--primary); font-size:0.72rem; font-weight:600;">Open Profile →</span>
      </div>
    `).join('')}
    ${usrMatches.slice(0, 4).map((u) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); ${u.isSelf ? 'openMyProfile()' : `viewUserProfile('${escapeHtml(u.id)}')`}">
        <span><span class="badge">${u.isSelf ? 'Me' : 'User'}</span> <strong>${escapeHtml(u.name)}</strong> · ${escapeHtml(u.branch)}</span>
        <span style="color:var(--primary); font-size:0.72rem; font-weight:600;">View Profile →</span>
      </div>
    `).join('')}
    ${drvMatches.slice(0, 4).map((d) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); selectedJobId='${escapeHtml(d.id)}'; drivesViewMode='all'; navigateTo('drives')">
        <span><span class="badge green">Drive</span> <strong>${escapeHtml(d.company)}</strong> · ${escapeHtml(d.role)}</span>
        <span style="color:var(--muted); font-size:0.72rem;">${escapeHtml(d.package)}</span>
      </div>
    `).join('')}
    ${appMatches.slice(0, 3).map((a) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); drivesViewMode='applications'; navigateTo('drives')">
        <span><span class="badge gold">App</span> <strong>${escapeHtml(a.company)}</strong> · ${escapeHtml(a.status || 'Submitted')}</span>
        <span style="color:var(--primary); font-size:0.72rem;">Open →</span>
      </div>
    `).join('')}
    ${agtMatches.slice(0, 3).map((a) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); activeAgentId='${escapeHtml(a.id)}'; navigateTo('ai-agent')">
        <span><span class="badge">AI</span> <strong>${escapeHtml(a.name)}</strong></span>
        <span style="color:var(--primary); font-size:0.72rem;">Chat →</span>
      </div>
    `).join('')}
    ${postMatches.slice(0, 2).map((p) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); feedFilter='all'; navigateTo('feed')">
        <span><span class="badge">Post</span> <strong>${escapeHtml(p.author)}:</strong> ${escapeHtml(p.text.slice(0, 45))}...</span>
      </div>
    `).join('')}
    ${progMatches.slice(0, 2).map((pr) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); navigateTo('programmes')">
        <span><span class="badge">${escapeHtml(pr.code)}</span> ${escapeHtml(pr.title)}</span>
      </div>
    `).join('')}
    ${campMatches.slice(0, 2).map((c) => `
      <div class="search-row-item" onclick="closeSearchDropdown(); navigateTo('campus')">
        <span><span class="badge">Campus</span> <strong>${escapeHtml(c.title)}</strong></span>
      </div>
    `).join('')}
  `;
  dd.classList.add('open');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) closeSearchDropdown();
  if (!e.target.closest('#notifPop') && !e.target.closest('#notifBellBtn')) closeNotifs();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeNotifs();
    closeSearchDropdown();
    if (typeof closePostModal === 'function') closePostModal();
    if (typeof closeModal === 'function') closeModal();
    if (typeof closeNewDriveModal === 'function') closeNewDriveModal();
    if (typeof closeUserModal === 'function') closeUserModal();
    if (typeof closeProfileSectionModal === 'function') closeProfileSectionModal();
    if (typeof closeContactInfoModal === 'function') closeContactInfoModal();
    if (typeof closeNetworkViewModal === 'function') closeNetworkViewModal();
    if (typeof closeAnalyticsModal === 'function') closeAnalyticsModal();
    if (typeof closeResetPasswordModal === 'function') closeResetPasswordModal();
    if (typeof closeLightbox === 'function') closeLightbox();
  }
});

function clearGlobalSearch() {
  const inp = document.getElementById('globalSearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  if (inp) inp.value = '';
  if (clearBtn) clearBtn.style.display = 'none';
  searchQuery = '';
  searchFullPage = false;
  closeSearchDropdown();
  renderCurrentPage();
}

function roleLabelText(u) {
  if (!u || !u.role) return 'Member';
  if (u.role === 'admin') return 'Placement Admin';
  if (u.role === 'staff') return 'Staff / Faculty';
  return 'Student';
}

function roleBadgeClass(role) {
  if (role === 'admin') return 'badge gold';
  if (role === 'staff') return 'badge';
  return 'badge green';
}

function renderProfileCardHtml() {
  const eligibleCount = allDrives.filter(isDriveEligible).length;
  const roleLabel = studentProfile.role === 'admin'
    ? 'Placement Admin'
    : studentProfile.role === 'staff'
      ? 'Verified Staff'
      : studentProfile.role === 'student'
        ? 'Verified Student'
        : 'NAAC & NBA · TNEA 2763';
  return `
    <div class="card">
      <div class="profile-cover"><img src="${escapeHtml(studentProfile.bannerUrl || './images/institute.jpg')}" alt="ACET Cover" /></div>
      <div class="card-pad" style="text-align:center;">
        <div class="profile-avatar" style="cursor:pointer;" onclick="openMyProfile()"><img src="${escapeHtml(studentProfile.avatarUrl || './acet-logo.jpg')}" alt="Profile Photo" style="object-fit:cover;" /></div>
        <div style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;" onclick="openMyProfile()">
          <strong style="font-size:0.95rem;">${escapeHtml(studentProfile.name)}</strong>
          ${IC.verified}
        </div>
        <p style="margin:0.2rem 0 0.5rem; font-size:0.74rem; color:var(--muted);">${escapeHtml(studentProfile.headline)}</p>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.35rem; margin-bottom:0.7rem;">
          <span class="badge">${roleLabel}</span>
          ${currentUser
            ? (studentProfile.role === 'staff'
                ? `<span class="badge green">${escapeHtml(studentProfile.branch || 'ACET')}${studentProfile.designation ? ` · ${escapeHtml(studentProfile.designation)}` : ''}</span>`
                : `<span class="badge green">${escapeHtml(studentProfile.branch || 'ACET')} · CGPA ${escapeHtml(studentProfile.cgpa)}</span>`)
            : `<span class="badge green">Autonomous</span>`}
        </div>
        ${!currentUser ? `<a href="/login.html" class="btn btn-primary" style="width:100%; margin-bottom:0.65rem; text-decoration:none;">Sign in · Student &amp; Placement Portal</a>` : ''}
        ${currentUser ? `
          <div class="kv-row" onclick="drivesViewMode='applications'; navigateTo('drives')"><span>My Applications</span><strong>${allApplications.length}</strong></div>
          <div class="kv-row" onclick="navigateTo('network')"><span>Connections</span><strong>${connectedIds.size}</strong></div>
          <div class="kv-row" onclick="openMyProfile()"><span>Followers</span><strong>${studentProfile.followersCount ?? 0}</strong></div>
        ` : `
          <div class="kv-row" onclick="navigateTo('network')"><span>Recruiting Partners</span><strong>800+</strong></div>
          <div class="kv-row" onclick="drivesViewMode='all'; navigateTo('drives')"><span>Placement Offers</span><strong>5,000+</strong></div>
        `}
        <div class="kv-row" onclick="drivesViewMode='eligible'; navigateTo('drives')"><span>Eligible Drives</span><strong>${eligibleCount} / ${allDrives.length}</strong></div>
        <div class="kv-row" onclick="feedFilter='saved'; navigateTo('feed')"><span>${IC.bookmark} Saved Items</span><strong>${savedIds.size}</strong></div>
        ${studentProfile.linkedinUrl
          ? `<a href="${escapeHtml(studentProfile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="kv-row" style="text-decoration:none; color:var(--primary);"><span>LinkedIn Profile</span><strong>Open ↗</strong></a>`
          : `<div class="kv-row" onclick="openMyProfile()"><span>LinkedIn Profile</span><strong>Link →</strong></div>`}
      </div>
    </div>

    <div class="card card-pad">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
        <strong style="font-size:0.83rem;">Eligibility Filter</strong>
        <span class="badge green">${eligibleCount} Match</span>
      </div>
      <div style="display:grid; gap:0.45rem;">
        <div class="grid-2" style="gap:0.45rem;">
          <select class="inp" onchange="studentProfile.branch=this.value; renderCurrentPage()">
            <option value="" ${!studentProfile.branch ? 'selected' : ''}>All Branches</option>
            ${['CSE','CSE-CYBER','AI&DS','CSBS','ECE','EEE','MECH','MCT','CIVIL'].map((b) =>
              `<option value="${b}" ${studentProfile.branch === b ? 'selected' : ''}>${b}</option>`
            ).join('')}
          </select>
          <input class="inp" type="number" step="0.1" min="0" max="10" value="${escapeHtml(studentProfile.cgpa)}" oninput="studentProfile.cgpa=Number(this.value)||0; renderCurrentPage()" />
        </div>
      </div>
    </div>

    <div class="card card-pad" style="font-size:0.77rem;">
      <strong style="display:block; margin-bottom:0.45rem;">Explore ACET Campus</strong>
      <div style="display:grid; gap:0.38rem;">
        <a href="#/programmes" onclick="navigateTo('programmes'); return false;" style="color:var(--primary); text-decoration:none; font-weight:600;">9 UG &amp; 2 Ph.D. Programmes →</a>
        <a href="#/campus" onclick="navigateTo('campus'); return false;" style="color:var(--primary); text-decoration:none; font-weight:600;">Campus Labs, Library &amp; Clubs →</a>
        <a href="#/ai-agent" onclick="navigateTo('ai-agent'); return false;" style="color:var(--primary); text-decoration:none; font-weight:600;">AI Placement Studio →</a>
        <a href="https://www.acetcbe.edu.in/" target="_blank" rel="noopener" style="color:var(--muted); text-decoration:none;">Official Website (acetcbe.edu.in) ↗</a>
      </div>
    </div>
  `;
}

function renderDriveCardHtml(d) {
  const ok = isDriveEligible(d);
  const applied = appliedDriveIds.has(d.id);
  const saved = savedIds.has(d.id);
  return `
    <article class="card" id="card-${escapeHtml(d.id)}" style="border-left:3px solid var(--primary);">
      <div class="card-pad">
        <div class="post-head">
          <div class="post-author">
            ${d.logoUrl
              ? `<img src="${escapeHtml(d.logoUrl)}" alt="${escapeHtml(d.company)}" onclick="openLightbox('${escapeHtml(d.logoUrl)}', '${escapeHtml(d.company)}')" style="width:46px; height:46px; object-fit:contain; border-radius:8px; border:1px solid var(--border); background:#ffffff; padding:3px; flex-shrink:0; cursor:pointer;" />`
              : `<div class="avatar-sm" style="border-radius:8px;">${escapeHtml(d.company.slice(0, 2).toUpperCase())}</div>`}
            <div>
              <div style="font-weight:700; font-size:0.95rem; color:var(--primary);">${escapeHtml(d.role)}</div>
              <div style="font-size:0.82rem; font-weight:600;">${escapeHtml(d.company)}</div>
              <div style="font-size:0.75rem; color:var(--muted); display:flex; align-items:center; gap:4px;">
                ${IC.pin} ${escapeHtml(d.location)} · Drive: ${escapeHtml(d.date)}
              </div>
            </div>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; justify-content:flex-end;">
            <span class="badge ${ok ? 'green' : 'gold'}">${ok ? `${IC.check} Eligible` : `Min ${escapeHtml(d.minCgpa)} CGPA`}</span>
            <span class="badge">${escapeHtml(d.status)}</span>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem 1.2rem; font-size:0.82rem; margin-bottom:0.55rem; color:var(--muted);">
          <span>CTC: <strong style="color:var(--text);">${escapeHtml(d.package)}</strong></span>
          <span>Rounds: <strong style="color:var(--text);">${escapeHtml(d.rounds)}</strong></span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.3rem; margin-bottom:0.85rem;">
          ${(d.branches || []).map((b) => `<span class="badge">${escapeHtml(b)}</span>`).join('')}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <button class="btn ${applied ? 'btn-green' : 'btn-primary'}" onclick="openModalById('${escapeHtml(d.id)}')">${applied ? `${IC.check} Applied` : 'Easy Apply'}</button>
          <button class="btn btn-outline" onclick="toggleSave('${escapeHtml(d.id)}')">${IC.bookmark} ${saved ? 'Saved' : 'Save'}</button>
          ${currentUser?.role === 'admin' ? `<button class="btn btn-ghost" onclick="openEditDriveModal('${escapeHtml(d.id)}')">${IC.edit} Edit / Logo</button>` : ''}
        </div>
      </div>
    </article>
  `;
}

function isPostLikedByMe(p) {
  if (!p) return false;
  if (currentUser && Array.isArray(p.likedBy)) return p.likedBy.includes(currentUser.id);
  return (Number(p.likes) || 0) > 0 && likedIds.has(p.id);
}

function resolvePostOwnerId(p) {
  if (!p) return '';
  if (p.ownerId && ((currentUser && currentUser.id === p.ownerId) || networkUsers.some((u) => u.id === p.ownerId))) {
    return p.ownerId;
  }
  const lowName = String(p.author || '').trim().toLowerCase();
  if (lowName) {
    if (currentUser && String(currentUser.name || '').trim().toLowerCase() === lowName) return currentUser.id;
    const matched = networkUsers.find((u) => String(u.name || '').trim().toLowerCase() === lowName);
    if (matched) return matched.id;
  }
  return '';
}

function getPostAuthorAvatar(p) {
  if (!p) return '';
  if (p.avatarUrl) return p.avatarUrl;
  const oid = resolvePostOwnerId(p);
  if (currentUser && oid && oid === currentUser.id) return studentProfile.avatarUrl || currentUser.avatarUrl || '';
  if (oid) {
    const u = networkUsers.find((x) => x.id === oid);
    if (u?.avatarUrl) return u.avatarUrl;
    if (profileData && profileData.id === oid && profileData.avatarUrl) return profileData.avatarUrl;
  }
  return '';
}

function isCommentsOpenForPost(p) {
  if (!p) return false;
  const count = (p.comments || []).length;
  if (openCommentPostIds.has(p.id)) return true;
  if (count > 0 && !collapsedCommentPostIds.has(p.id)) return true;
  return false;
}

function renderCommentsListHtml(comments) {
  if (!comments || !comments.length) {
    return '<div style="font-size:0.76rem; color:var(--muted);">No comments yet. Write the first comment below.</div>';
  }
  return comments.map((c) => {
    const dt = c.createdAt ? String(c.createdAt).slice(0, 10) : '';
    return `
      <div style="background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:0.48rem 0.68rem; font-size:0.79rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:2px;">
          <strong style="color:var(--text);">${escapeHtml(c.user || 'ACET Member')}</strong>
          ${dt ? `<span style="font-size:0.7rem; color:var(--muted);">${escapeHtml(dt)}</span>` : ''}
        </div>
        <div style="color:var(--text); white-space:pre-wrap; overflow-wrap:anywhere;">${escapeHtml(c.text)}</div>
      </div>
    `;
  }).join('');
}

function renderPostCardHtml(p) {
  const liked = isPostLikedByMe(p);
  const saved = savedIds.has(p.id);
  const oid = resolvePostOwnerId(p);
  const isOwnPost = Boolean(currentUser && oid && oid === currentUser.id);
  const following = (currentUser && oid) ? followingIds.has(oid) : followingAuthors.has(p.author);
  const comments = p.comments || [];
  const commentsOpen = isCommentsOpenForPost(p);
  const authorAvatar = getPostAuthorAvatar(p);
  return `
    <article class="card" id="post-${escapeHtml(p.id)}">
      <div class="card-pad" style="padding-bottom:0.65rem;">
        <div class="post-head">
          <div class="post-author">
            <div class="avatar-sm" style="overflow:hidden; ${oid ? 'cursor:pointer;' : ''}" ${oid ? `onclick="viewUserProfile('${escapeHtml(oid)}')"` : ''}>
              ${authorAvatar
                ? `<img src="${escapeHtml(authorAvatar)}" alt="${escapeHtml(p.author)}" style="width:100%; height:100%; object-fit:cover; display:block;" />`
                : escapeHtml(p.author.slice(0, 2).toUpperCase())}
            </div>
            <div>
              <div style="display:flex; align-items:center; gap:4px; font-weight:700; font-size:0.89rem;">
                ${oid
                  ? `<a href="#/user/${escapeHtml(oid)}" onclick="viewUserProfile('${escapeHtml(oid)}'); return false;" style="color:inherit; text-decoration:none; cursor:pointer;">${escapeHtml(p.author)}</a>`
                  : `<span>${escapeHtml(p.author)}</span>`}
                ${IC.verified}
              </div>
              <div style="font-size:0.74rem; color:var(--muted);">${escapeHtml(p.headline)} · ${escapeHtml(p.time)}</div>
            </div>
          </div>
          <div style="display:flex; gap:0.25rem; align-items:center;">
            ${canManagePost(p)
              ? `<button class="btn btn-ghost" style="padding:0.22rem 0.55rem; font-size:0.74rem; border:none;" onclick="openEditPostModal('${escapeHtml(p.id)}')">${IC.edit} Edit</button>
                 <button class="btn btn-ghost" style="padding:0.22rem 0.55rem; font-size:0.74rem; border:none; color:var(--red);" onclick="deletePost('${escapeHtml(p.id)}')">${IC.trash} Remove</button>`
              : ''}
            ${!isOwnPost ? `
              <button type="button" class="btn btn-ghost" style="padding:0.22rem 0.65rem; font-size:0.74rem; border:none; color:${following ? 'var(--green)' : 'var(--primary)'};" onclick="toggleFollowAuthor('${escapeJsAttr(p.author)}', '${escapeJsAttr(oid)}')">
                ${following ? `${IC.check} Following` : `${IC.plus} Follow`}
              </button>
            ` : ''}
          </div>
        </div>
        ${(() => {
          const celLabel = typeof p.celebration === 'string' ? p.celebration : (p.celebration && p.celebration.label);
          return celLabel ? `<div style="margin-bottom:0.45rem;"><span class="badge green" style="font-size:0.74rem; padding:0.2rem 0.6rem;">Milestone · ${escapeHtml(celLabel)}</span></div>` : '';
        })()}
        <p style="margin:0; font-size:0.87rem; white-space:pre-wrap;">${escapeHtml(p.text)}</p>
        ${p.document && p.document.url ? `
          <div style="margin-top:0.6rem; padding:0.65rem 0.85rem; border-radius:8px; border:1px solid var(--border); background:var(--surface-alt); display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:0.55rem; min-width:0;">
              ${IC.file}
              <div style="min-width:0;">
                <div style="font-size:0.83rem; font-weight:700; color:var(--text); word-break:break-word;">${escapeHtml(p.document.name || 'Attached Document')}</div>
                <div style="font-size:0.72rem; color:var(--muted);">Document${p.document.size ? ` · ${(p.document.size / 1024).toFixed(1)} KB` : ''}</div>
              </div>
            </div>
            <a href="${escapeHtml(p.document.url)}" target="_blank" rel="noopener noreferrer" download="${escapeHtml(p.document.name || 'document')}" class="btn btn-outline" style="padding:0.26rem 0.7rem; font-size:0.74rem; text-decoration:none;">Open / Download ↗</a>
          </div>
        ` : ''}
        ${p.poll && p.poll.question && Array.isArray(p.poll.options) && p.poll.options.length ? (() => {
          const totalVotes = p.poll.options.reduce((s, o) => s + (o.votes || 0), 0);
          return `
            <div style="margin-top:0.65rem; padding:0.75rem 0.85rem; border-radius:8px; border:1px solid var(--border); background:var(--surface-alt);">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
                <strong style="font-size:0.85rem; color:var(--text);">${escapeHtml(p.poll.question)}</strong>
                <span style="font-size:0.72rem; color:var(--muted);">${totalVotes} vote(s)</span>
              </div>
              <div style="display:grid; gap:0.35rem;">
                ${p.poll.options.map((opt, idx) => {
                  const pct = totalVotes ? Math.round(((opt.votes || 0) / totalVotes) * 100) : 0;
                  return `
                    <button type="button" class="poll-opt" onclick="voteCustomPostPoll('${escapeHtml(p.id)}', ${idx})">
                      <div class="poll-bar" style="width:${pct}%"></div>
                      <span>${escapeHtml(opt.label)}</span>
                      <span>${pct}% (${opt.votes || 0})</span>
                    </button>`;
                }).join('')}
              </div>
            </div>
          `;
        })() : ''}
        ${p.project && p.project.title ? `
          <div style="margin-top:0.65rem; padding:0.75rem 0.85rem; border-radius:8px; border:1px solid var(--border); background:var(--surface-alt);">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.35rem;">
              <strong style="font-size:0.9rem; color:var(--primary); display:inline-flex; align-items:center; gap:5px;">${IC.code} ${escapeHtml(p.project.title)}</strong>
              <span class="badge green">Student Project</span>
            </div>
            ${(p.project.techStack || []).length ? `
              <div style="display:flex; flex-wrap:wrap; gap:0.3rem; margin-bottom:0.5rem;">
                ${p.project.techStack.map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join('')}
              </div>
            ` : ''}
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
              ${p.project.repoUrl ? `<a href="${escapeHtml(p.project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:0.26rem 0.65rem; font-size:0.74rem; text-decoration:none;">GitHub Repo ↗</a>` : ''}
              ${p.project.liveUrl ? `<a href="${escapeHtml(p.project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:0.26rem 0.65rem; font-size:0.74rem; text-decoration:none;">Live Demo ↗</a>` : ''}
              ${p.project.fileUrl ? `<a href="${escapeHtml(p.project.fileUrl)}" download="${escapeHtml(p.project.fileName || 'project-file')}" class="btn btn-primary" style="padding:0.26rem 0.7rem; font-size:0.74rem; text-decoration:none;">${IC.file} ${escapeHtml(p.project.fileName || 'Download Project')}</a>` : ''}
            </div>
          </div>
        ` : ''}
      </div>
      ${p.image ? `<img src="${escapeHtml(p.image)}" alt="Post attachment" class="post-media" onclick="openLightbox('${escapeJsAttr(p.image)}', '${escapeJsAttr(p.author)}')" />` : ''}
      ${(() => {
        const videoUrl = typeof p.video === 'string' ? p.video : (p.video && p.video.url);
        return videoUrl ? `<video src="${escapeHtml(videoUrl)}" controls preload="metadata" style="width:100%; max-height:420px; background:#000; display:block; border-top:1px solid var(--border); border-bottom:1px solid var(--border);"></video>` : '';
      })()}
      <div class="post-stats">
        <span style="display:inline-flex; align-items:center; gap:4px;">${IC.like} ${escapeHtml(p.likes || 0)}</span>
        <button type="button" style="border:none; background:transparent; color:var(--muted); font-size:0.75rem; font-family:inherit; cursor:pointer; padding:0;" onclick="toggleComments('${escapeHtml(p.id)}')">${comments.length} comment(s)</button>
      </div>
      <div class="post-actions">
        <button class="p-act ${liked ? 'liked' : ''}" onclick="likePost('${escapeHtml(p.id)}')">${IC.like} <span>${liked ? 'Liked' : 'Like'}</span></button>
        <button class="p-act" onclick="toggleComments('${escapeHtml(p.id)}')">${IC.comment} <span>Comment</span></button>
        <button class="p-act" onclick="repostToFeed('${escapeHtml(p.id)}')">${IC.repost} <span>Repost</span></button>
        <button class="p-act ${saved ? 'saved' : ''}" onclick="toggleSave('${escapeHtml(p.id)}')">${IC.bookmark} <span>${saved ? 'Saved' : 'Save'}</span></button>
      </div>
      <div class="comments-drawer ${commentsOpen ? 'open' : ''}" id="comments-${escapeHtml(p.id)}">
        <div style="display:grid; gap:0.45rem; margin-bottom:0.55rem;">
          ${renderCommentsListHtml(comments)}
        </div>
        <div style="display:flex; gap:0.4rem;">
          <input id="cinput-${escapeHtml(p.id)}" class="inp" placeholder="Add a comment..." onkeydown="if(event.key==='Enter') addComment('${escapeHtml(p.id)}')" />
          <button class="btn btn-primary" style="border-radius:8px;" onclick="addComment('${escapeHtml(p.id)}')">Post</button>
        </div>
      </div>
    </article>
  `;
}

function renderLinkedInStripHtml() {
  const eligibleCount = allDrives.filter(isDriveEligible).length;
  const myLinkedin = studentProfile.linkedinUrl || 'https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/';
  return `
    <div class="card card-pad" style="margin-top:0.9rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
      <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
        <strong style="font-size:0.84rem;">Quick Career &amp; LinkedIn Links:</strong>
        <button class="fpill" onclick="drivesViewMode='applications'; navigateTo('drives')">My Applications (${allApplications.length})</button>
        <button class="fpill" onclick="navigateTo('network')">Connections (${connectedIds.size})</button>
        <button class="fpill" onclick="drivesViewMode='eligible'; navigateTo('drives')">Eligible Drives (${eligibleCount}/${allDrives.length})</button>
        <button class="fpill" onclick="feedFilter='saved'; navigateTo('feed')">Saved Items (${savedIds.size})</button>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
        <a href="${escapeHtml(myLinkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size:0.75rem; text-decoration:none;">Application LinkedIn ↗</a>
        <a href="https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size:0.75rem; text-decoration:none;">ACET Official LinkedIn ↗</a>
      </div>
    </div>
  `;
}

function renderPollCardHtml() {
  const total = campusPoll.options.reduce((s, o) => s + o.votes, 0);
  return `
    <article class="card card-pad">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
        <strong style="font-size:0.88rem;">ACET Campus Poll</strong>
        <span style="font-size:0.73rem; color:var(--muted);">${total} votes</span>
      </div>
      <p style="margin:0 0 0.65rem; font-size:0.85rem; font-weight:600;">${escapeHtml(campusPoll.question)}</p>
      <div style="display:grid; gap:0.45rem;">
        ${campusPoll.options.map((o, idx) => {
          const pct = total ? Math.round((o.votes / total) * 100) : 0;
          const voted = campusPoll.votedIdx !== null;
          return `
            <button class="poll-opt" onclick="votePoll(${idx})">
              ${voted ? `<span class="poll-bar" style="width:${pct}%;"></span>` : ''}
              <span class="poll-txt">
                <span>${escapeHtml(o.label)} ${campusPoll.votedIdx === idx ? '✓' : ''}</span>
                ${voted ? `<span>${pct}%</span>` : ''}
              </span>
            </button>`;
        }).join('')}
      </div>
    </article>
  `;
}

function renderChatWidgetHtml(isStudio = false) {
  const ag = getActiveAgent();
  if (!ag) return '';
  const agentOptions = allAgents.map((a) =>
    `<option value="${escapeHtml(a.id)}" ${a.id === ag.id ? 'selected' : ''}>${escapeHtml(a.name)} (${escapeHtml(a.badge)})</option>`
  ).join('');
  return `
    <div class="card card-pad">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <div>
          <strong style="font-size:0.93rem;">${escapeHtml(ag.name)}</strong>
          <div style="font-size:0.73rem; color:var(--muted);">${escapeHtml(ag.role)} · ${escapeHtml(agentConnectionStatus)}</div>
        </div>
        <span class="badge green">${connectedApiKey ? 'Gemini Live' : 'Active'}</span>
      </div>
      <div style="margin-top:0.5rem; display:flex; gap:0.45rem; align-items:center;">
        <select class="inp" style="flex:1;" onchange="selectAgent(this.value)">${agentOptions}</select>
        ${!isStudio ? `<button class="btn btn-outline" style="padding:0.38rem 0.7rem; font-size:0.73rem;" onclick="navigateTo('ai-agent')">Studio</button>` : ''}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.32rem; margin-top:0.5rem;">
        <button class="fpill" style="font-size:0.7rem; padding:0.2rem 0.55rem;" onclick="quickAsk('Show upcoming drives')">Upcoming drives</button>
        <button class="fpill" style="font-size:0.7rem; padding:0.2rem 0.55rem;" onclick="quickAsk('Eligible for my CGPA?')">My CGPA check</button>
        <button class="fpill" style="font-size:0.7rem; padding:0.2rem 0.55rem;" onclick="quickAsk('Interview prep for Zoho & TCS')">Interview prep</button>
      </div>
      <div class="chat-box ${isStudio ? 'studio' : ''}" id="chatBox">
        ${chatMessages.map((m) => `<div class="msg ${m.role}">${escapeHtml(m.text)}</div>`).join('')}
      </div>
      <div style="display:flex; gap:0.45rem;">
        <input id="chatInput" class="inp" type="text" placeholder="Write a message..." onkeydown="if(event.key==='Enter') sendChat()" />
        <button class="btn btn-primary" style="border-radius:8px; padding:0.45rem 0.9rem;" onclick="sendChat()">${IC.send}</button>
      </div>
    </div>
  `;
}

function renderGlobalSearchBannerHtml(q) {
  const { drvMatches, appMatches, usrMatches, mentorMatch, postMatches, agtMatches, progMatches, campMatches, total } = collectSearchMatches(q);

  return `
    <section class="card card-pad" style="border-left:4px solid var(--primary); margin-bottom:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
        <div>
          <strong style="font-size:0.98rem;">Search Results for “${escapeHtml(q)}”</strong>
          <span class="badge green" style="margin-left:0.4rem;">${total} response(s)</span>
        </div>
        <button class="btn btn-ghost" style="padding:0.2rem 0.6rem; font-size:0.75rem;" onclick="clearGlobalSearch()">Clear Search ×</button>
      </div>
      ${total === 0 ? `<div style="font-size:0.83rem; color:var(--muted);">No matching drives, users, applications, posts, AI agents, programmes, or campus items found.</div>` : `
        <div style="display:grid; gap:0.45rem; max-height:290px; overflow-y:auto;">
          ${mentorMatch.map((m) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge gold">Mentor</span> <strong>${escapeHtml(m.name)}</strong></span>
              <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="switchProfileView('mentor'); navigateTo('profile')">Open Mentor Profile →</button>
            </div>
          `).join('')}
          ${drvMatches.map((d) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge">Drive</span> <strong>${escapeHtml(d.company)}</strong> — ${escapeHtml(d.role)} (${escapeHtml(d.package)})</span>
              <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="selectedJobId='${escapeHtml(d.id)}'; drivesViewMode='all'; navigateTo('drives')">Open Drive →</button>
            </div>
          `).join('')}
          ${appMatches.map((a) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge green">Application</span> <strong>${escapeHtml(a.company)}</strong> · ${escapeHtml(a.name)} (${escapeHtml(a.status || 'Submitted')})</span>
              <div style="display:flex; gap:0.35rem;">
                ${(a.linkedinUrl || studentProfile.linkedinUrl) ? `<a href="${escapeHtml(a.linkedinUrl || studentProfile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem; text-decoration:none;">LinkedIn ↗</a>` : ''}
                <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="drivesViewMode='applications'; navigateTo('drives')">Open Application →</button>
              </div>
            </div>
          `).join('')}
          ${usrMatches.map((u) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge">User</span> <strong>${escapeHtml(u.name)}</strong> · ${escapeHtml(u.branch)} (${escapeHtml(u.role)})</span>
              <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
                <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="${u.isSelf ? 'openMyProfile()' : `viewUserProfile('${escapeHtml(u.id)}')`}">View Profile →</button>
                ${!u.isSelf ? renderConnectControlHtml(u.id, { defaultBtnClass: 'btn-outline', style: 'padding:0.18rem 0.55rem; font-size:0.72rem;' }) : ''}
                ${u.linkedinUrl ? `<a href="${escapeHtml(u.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem; text-decoration:none;">LinkedIn ↗</a>` : ''}
              </div>
            </div>
          `).join('')}
          ${postMatches.map((p) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge">${escapeHtml(p.category)}</span> <strong>${escapeHtml(p.author)}:</strong> ${escapeHtml((p.project?.title ? p.project.title + ' — ' : '') + p.text.slice(0, 85))}</span>
              <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="feedFilter='all'; navigateTo('feed')">View Post →</button>
            </div>
          `).join('')}
          ${agtMatches.map((a) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge gold">AI Agent</span> <strong>${escapeHtml(a.name)}</strong> · ${escapeHtml(a.role)}</span>
              <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="activeAgentId='${escapeHtml(a.id)}'; navigateTo('ai-agent')">Chat →</button>
            </div>
          `).join('')}
          ${progMatches.map((pr) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge">${escapeHtml(pr.code)}</span> <strong>${escapeHtml(pr.title)}</strong></span>
              <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="navigateTo('programmes')">View Programme →</button>
            </div>
          `).join('')}
          ${campMatches.map((c) => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; padding:0.45rem 0.65rem; border:1px solid var(--border); border-radius:6px; background:var(--surface-alt); font-size:0.8rem;">
              <span><span class="badge">Campus</span> <strong>${escapeHtml(c.title)}</strong> · ${escapeHtml(c.sub)}</span>
              <button class="btn btn-outline" style="padding:0.18rem 0.55rem; font-size:0.72rem;" onclick="navigateTo('campus')">View Campus →</button>
            </div>
          `).join('')}
        </div>
      `}
    </section>
  `;
}

function renderCurrentPage() {
  const root = document.getElementById('pageRoot');
  const q = searchQuery;
  renderPageInner(root, q);
  if (q && searchFullPage) {
    root.insertAdjacentHTML('afterbegin', renderGlobalSearchBannerHtml(q));
  }
}

function renderPageInner(root, q) {

  if (currentPage === 'feed') {
    const slide = HERO_SLIDES[heroSlideIdx] || HERO_SLIDES[0];
    let drives = allDrives.filter((d) => !q || (d.company + d.role + d.location).toLowerCase().includes(q));
    let posts = allPosts.filter((p) => !q || (p.author + p.text + p.category + (p.project?.title || '') + (p.project?.techStack || []).join(' ')).toLowerCase().includes(q));
    if (feedFilter === 'posts') drives = [];
    if (feedFilter === 'jobs') posts = [];
    if (feedFilter === 'projects') {
      drives = [];
      posts = posts.filter((p) => p.category === 'Student Project' || Boolean(p.project && p.project.title));
    }
    if (feedFilter === 'saved') {
      drives = drives.filter((d) => savedIds.has(d.id));
      posts = posts.filter((p) => savedIds.has(p.id));
    }

    root.innerHTML = `
      <div class="layout-3col">
        <aside>${renderProfileCardHtml()}</aside>
        <main>
          <div class="card card-pad">
            <div style="display:flex; align-items:center; gap:0.75rem;">
              ${(() => {
                const avSrc = studentProfile.avatarUrl || profileData?.avatarUrl || (studentProfile.role === 'admin' ? './acet-logo.jpg' : '');
                const isLogo = avSrc === './acet-logo.jpg';
                return `
                  <div class="composer-avatar ${isLogo ? 'is-logo' : ''}" onclick="openMyProfile()" title="${escapeHtml(studentProfile.name)}">
                    ${avSrc ? `<img src="${escapeHtml(avSrc)}" alt="${escapeHtml(studentProfile.name)}" />` : escapeHtml(studentProfile.name.slice(0, 2).toUpperCase())}
                  </div>
                `;
              })()}
              <button type="button" class="composer-trigger" onclick="openPostModal()">Start a post</button>
            </div>
            <div class="composer-actions">
              <button type="button" class="composer-act" onclick="openPostModal('image')">${IC.photo} <span>Upload Image</span></button>
              <button type="button" class="composer-act" onclick="openPostModal('project')">${IC.code} <span>Upload Project</span></button>
              <button type="button" class="composer-act" onclick="${studentProfile.role === 'admin' ? 'openNewDriveModal()' : "navigateTo('drives')"}">${IC.briefcaseSm} <span>${studentProfile.role === 'admin' ? 'Post Job' : 'Browse Jobs'}</span></button>
              <button type="button" class="composer-act" onclick="navigateTo('ai-agent')">${IC.spark} <span>AI Agent</span></button>
            </div>
          </div>

          <section class="card">
            <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.cap)}" style="width:100%; height:200px; object-fit:cover; display:block; cursor:pointer; border-bottom:1px solid var(--border);"
              onclick="openLightbox('${escapeHtml(slide.src)}', '${escapeHtml(slide.cap)}')" />
            <div class="card-pad">
              <strong style="font-size:0.96rem;">Akshaya College of Engineering &amp; Technology (Autonomous)</strong>
              <div style="font-size:0.77rem; color:var(--muted); margin-top:2px;">${escapeHtml(slide.cap)}</div>
              <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:0.4rem; margin-top:0.6rem;">
                ${HERO_SLIDES.map((s, idx) => `
                  <button style="padding:0; border:2px solid ${idx === heroSlideIdx ? 'var(--primary)' : 'var(--border)'}; border-radius:6px; overflow:hidden; height:44px; background:transparent; cursor:pointer;" onclick="heroSlideIdx=${idx}; renderCurrentPage()">
                    <img src="${escapeHtml(s.src)}" alt="ACET slide" style="width:100%; height:100%; object-fit:cover; display:block;" />
                  </button>
                `).join('')}
              </div>
            </div>
          </section>

          <div class="feed-divider">
            <hr />
            <span>Filter feed:</span>
            <button class="fpill ${feedFilter === 'all' ? 'active' : ''}" onclick="feedFilter='all'; renderCurrentPage()">Top</button>
            <button class="fpill ${feedFilter === 'jobs' ? 'active' : ''}" onclick="feedFilter='jobs'; renderCurrentPage()">Jobs</button>
            <button class="fpill ${feedFilter === 'posts' ? 'active' : ''}" onclick="feedFilter='posts'; renderCurrentPage()">Posts</button>
            <button class="fpill ${feedFilter === 'projects' ? 'active' : ''}" onclick="feedFilter='projects'; renderCurrentPage()">Projects</button>
            <button class="fpill ${feedFilter === 'saved' ? 'active' : ''}" onclick="feedFilter='saved'; renderCurrentPage()">Saved (${savedIds.size})</button>
          </div>

          ${renderUndoDeleteBannerHtml()}
          ${renderPollCardHtml()}
          ${drives.map(renderDriveCardHtml).join('') + posts.map(renderPostCardHtml).join('') || '<div class="card card-pad" style="color:var(--muted);">No items match this filter.</div>'}
        </main>

        <aside class="right-rail">
          ${renderChatWidgetHtml(false)}
          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
              <strong style="font-size:0.88rem;">Application Users</strong>
              <button class="btn btn-ghost" style="padding:0.15rem 0.55rem; font-size:0.71rem;" onclick="navigateTo('network')">View all</button>
            </div>
            <div style="display:grid; gap:0.65rem;">
              ${networkUsers.slice(0, 3).map((u) => {
                const conn = connectedIds.has(u.id);
                const ini = u.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
                return `
                  <div style="display:flex; gap:0.55rem; align-items:flex-start;">
                    <div class="avatar-sm" style="width:38px; height:38px; font-size:0.74rem; overflow:hidden;">
                      ${u.avatarUrl ? `<img src="${escapeHtml(u.avatarUrl)}" alt="${escapeHtml(u.name)}" style="width:100%; height:100%; object-fit:cover;" />` : escapeHtml(ini)}
                    </div>
                    <div style="flex:1; min-width:0;">
                      <div style="font-weight:700; font-size:0.82rem; cursor:pointer; color:var(--primary);" onclick="viewUserProfile('${escapeHtml(u.id)}')">${escapeHtml(u.name)}</div>
                      <div style="font-size:0.72rem; color:var(--muted); margin-bottom:0.35rem;">${escapeHtml(u.branch)} · ${escapeHtml(u.role === 'admin' ? 'Placement Admin' : 'Student')} · ${u.appliedCount} app(s)</div>
                      <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
                        <button class="btn btn-outline" style="padding:0.22rem 0.6rem; font-size:0.72rem;" onclick="viewUserProfile('${escapeHtml(u.id)}')">View Profile</button>
                        ${renderConnectControlHtml(u.id, { defaultBtnClass: 'btn-ghost', style: 'padding:0.22rem 0.65rem; font-size:0.74rem;' })}
                        ${u.linkedinUrl ? `<a href="${escapeHtml(u.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="padding:0.22rem 0.55rem; font-size:0.72rem; text-decoration:none;">LinkedIn ↗</a>` : ''}
                      </div>
                    </div>
                  </div>`;
              }).join('') || '<div style="font-size:0.76rem; color:var(--muted);">No other registered users yet.</div>'}
            </div>
          </div>
          <div class="card card-pad">
            <strong style="font-size:0.88rem; display:block; margin-bottom:0.45rem;">ACET News &amp; Highlights</strong>
            <ul style="margin:0; padding-left:1.05rem; font-size:0.76rem; color:var(--muted); display:grid; gap:0.35rem;">
              <li><strong>800+</strong> Recruiters · <strong>5,000+</strong> Offers</li>
              <li><strong>₹18 LPA</strong> Highest (25–26) · <strong>₹10 LPA</strong> Intl.</li>
              <li><strong>NBA Accredited:</strong> CSE, ECE, Civil, Mechatronics</li>
              <li><strong>TNEA Code:</strong> 2763 · Autonomous Campus</li>
            </ul>
          </div>
        </aside>
      </div>
    `;
    scrollChatBottom();
    return;
  }

  if (currentPage === 'drives') {
    let drives = allDrives.filter((d) => !q || (d.company + d.role + d.location + (d.branches || []).join(' ')).toLowerCase().includes(q));
    if (drivesViewMode === 'eligible') {
      drives = drives.filter(isDriveEligible);
    }
    const activeJob = drives.find((d) => d.id === selectedJobId) || drives[0] || null;
    root.innerHTML = `
      <div class="layout-2col">
        <aside>${renderProfileCardHtml()}</aside>
        <main>
          <div class="card card-pad" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <h2 style="margin:0; font-size:1.15rem;">Top job picks &amp; Applications</h2>
              <div style="font-size:0.8rem; color:var(--muted);">${escapeHtml(studentProfile.branch || 'All Branches')} · ${escapeHtml(studentProfile.cgpa)} CGPA · ${allApplications.length} application(s)</div>
            </div>
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
              <button class="fpill ${drivesViewMode === 'all' ? 'active' : ''}" onclick="drivesViewMode='all'; renderCurrentPage()">All (${allDrives.length})</button>
              <button class="fpill ${drivesViewMode === 'eligible' ? 'active' : ''}" onclick="drivesViewMode='eligible'; renderCurrentPage()">Eligible (${allDrives.filter(isDriveEligible).length})</button>
              <button class="fpill ${drivesViewMode === 'applications' ? 'active' : ''}" onclick="drivesViewMode='applications'; renderCurrentPage()">My Applications (${allApplications.length})</button>
              ${studentProfile.role === 'admin' ? `<button class="btn btn-primary" onclick="openNewDriveModal()">${IC.plus} Post a job</button>` : ''}
            </div>
          </div>

          ${drivesViewMode === 'applications' ? `
            <div class="card card-pad">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <strong style="font-size:0.98rem;">My Applications &amp; LinkedIn Responses (${allApplications.length})</strong>
                ${studentProfile.linkedinUrl ? `<a href="${escapeHtml(studentProfile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size:0.75rem; text-decoration:none;">Your LinkedIn Profile ↗</a>` : ''}
              </div>
              <div style="display:grid; gap:0.6rem;">
                ${allApplications.filter((a) => !q || (a.company + ' ' + (a.role || '') + ' ' + a.name + ' ' + a.branch + ' ' + (a.status || '')).toLowerCase().includes(q)).length ? allApplications.filter((a) => !q || (a.company + ' ' + (a.role || '') + ' ' + a.name + ' ' + a.branch + ' ' + (a.status || '')).toLowerCase().includes(q)).map((a) => `
                  <div style="padding:0.75rem 0.9rem; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
                    <div>
                      <strong style="font-size:0.9rem; color:var(--primary);">${escapeHtml(a.company)}${a.role ? ` — ${escapeHtml(a.role)}` : ''}</strong>
                      <div style="font-size:0.78rem; color:var(--muted); margin-top:2px;">Applicant: ${escapeHtml(a.name)} (${escapeHtml(a.branch)} · ${escapeHtml(a.cgpa)} CGPA)${a.phone ? ` · Contact: <a href="tel:${escapeHtml(a.phone)}" style="color:var(--primary); font-weight:600; text-decoration:none;">${escapeHtml(a.phone)}</a>` : ''} · Applied: ${escapeHtml((a.submittedAt || '').slice(0, 10))}</div>
                    </div>
                    <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
                      <span class="badge ${a.status === 'Selected' || a.status === 'Shortlisted' ? 'green' : ''}">${escapeHtml(a.status || 'Submitted')}</span>
                      ${a.resumeUrl ? `<a href="${escapeHtml(a.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:0.24rem 0.65rem; font-size:0.74rem; text-decoration:none;" title="${escapeHtml(a.resumeName || 'Resume')}">Resume ↗</a>` : ''}
                      ${(a.linkedinUrl || studentProfile.linkedinUrl) ? `<a href="${escapeHtml(a.linkedinUrl || studentProfile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding:0.24rem 0.65rem; font-size:0.74rem; text-decoration:none;">LinkedIn ↗</a>` : ''}
                      <button class="btn btn-ghost" style="padding:0.24rem 0.6rem; font-size:0.74rem;" onclick="selectedJobId='${escapeHtml(a.driveId)}'; drivesViewMode='all'; renderCurrentPage()">View Job</button>
                      <button class="btn btn-ghost" style="padding:0.24rem 0.6rem; font-size:0.74rem; color:var(--red);" onclick="deleteApplication('${escapeHtml(a.id)}')">Remove</button>
                    </div>
                  </div>
                `).join('') : `<div style="color:var(--muted); font-size:0.84rem;">No applications submitted yet. Switch to All Drives and click Easy Apply to submit with your LinkedIn link.</div>`}
              </div>
            </div>
          ` : `
            <div class="jobs-split">
              <div class="card" style="margin:0;">
                ${drives.map((d) => {
                  const sel = activeJob && activeJob.id === d.id;
                  const ok = isDriveEligible(d);
                  return `
                    <div class="job-row ${sel ? 'selected' : ''}" onclick="selectedJobId='${escapeHtml(d.id)}'; renderCurrentPage()">
                      <div style="display:flex; gap:0.6rem; align-items:flex-start;">
                        ${d.logoUrl
                          ? `<img src="${escapeHtml(d.logoUrl)}" alt="${escapeHtml(d.company)}" style="width:36px; height:36px; object-fit:contain; border-radius:6px; border:1px solid var(--border); background:#ffffff; padding:2px; flex-shrink:0;" />`
                          : `<div class="avatar-sm" style="width:36px; height:36px; border-radius:6px; font-size:0.74rem;">${escapeHtml(d.company.slice(0, 2).toUpperCase())}</div>`}
                        <div style="flex:1; min-width:0;">
                          <div style="display:flex; justify-content:space-between; gap:0.4rem; align-items:center;">
                            <strong style="font-size:0.9rem; color:var(--primary);">${escapeHtml(d.role)}</strong>
                            <span class="badge ${ok ? 'green' : 'gold'}">${ok ? 'Eligible' : `Min ${d.minCgpa}`}</span>
                          </div>
                          <div style="font-size:0.8rem; font-weight:600; margin-top:2px;">${escapeHtml(d.company)}</div>
                          <div style="font-size:0.74rem; color:var(--muted); margin-top:2px;">${escapeHtml(d.location)} · ${escapeHtml(d.package)}</div>
                        </div>
                      </div>
                    </div>`;
                }).join('') || '<div class="card-pad">No jobs match search or filter.</div>'}
              </div>

              <div>
                ${activeJob ? renderDriveCardHtml(activeJob) : ''}
                ${allApplications.length ? `
                  <div class="card card-pad" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                    <span style="font-size:0.83rem;">You have <strong>${allApplications.length}</strong> submitted application(s) with LinkedIn linked.</span>
                    <button class="btn btn-outline" style="font-size:0.76rem;" onclick="drivesViewMode='applications'; renderCurrentPage()">Open My Applications →</button>
                  </div>
                ` : ''}
              </div>
            </div>
          `}
        </main>
      </div>
    `;
    return;
  }

  if (currentPage === 'network') {
    const netStaff = networkUsers.filter((u) => u.role === 'staff');
    const netStu = networkUsers.filter((u) => u.role === 'student');
    const netAdm = networkUsers.filter((u) => u.role === 'admin');
    const people = networkUsers.filter((u) =>
      (networkRoleFilter === 'all' || u.role === networkRoleFilter) &&
      (!q || `${u.name} ${u.branch} ${u.role} ${u.designation || ''} ${u.headline}`.toLowerCase().includes(q))
    );
    root.innerHTML = `
      <div class="layout-2col">
        <aside>
          <div class="card card-pad">
            <strong style="font-size:0.92rem; display:block; margin-bottom:0.5rem;">Application User Network</strong>
            <div class="kv-row" onclick="networkRequestsTab='incoming'; renderCurrentPage()"><span>Invitations</span><strong style="${incomingRequests.length ? 'color:var(--red);' : ''}">${incomingRequests.length}</strong></div>
            <div class="kv-row" onclick="networkRequestsTab='sent'; renderCurrentPage()"><span>Sent Requests</span><strong>${sentRequests.length}</strong></div>
            <div class="kv-row" onclick="networkRoleFilter='staff'; renderCurrentPage()"><span>Staff &amp; Faculty</span><strong>${netStaff.length}</strong></div>
            <div class="kv-row" onclick="networkRoleFilter='student'; renderCurrentPage()"><span>Students</span><strong>${netStu.length}</strong></div>
            <div class="kv-row" onclick="drivesViewMode='applications'; navigateTo('drives')"><span>My Applications</span><strong>${allApplications.length}</strong></div>
            <div class="kv-row"><span>Connected Users</span><strong>${connectedIds.size}</strong></div>
            <div class="kv-row"><span>Registered Users</span><strong>${networkUsers.length + (currentUser ? 1 : 0)}</strong></div>
            <div class="kv-row"><span>Following</span><strong>${followingIds.size}</strong></div>
          </div>
        </aside>
        <main>
          ${currentUser ? `
            <div class="card card-pad" id="networkInvitationsCard">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.55rem; margin-bottom:0.7rem;">
                <div>
                  <h2 style="margin:0; font-size:1.02rem;">Invitations &amp; Connection Requests</h2>
                  <p style="margin:2px 0 0; font-size:0.76rem; color:var(--muted);">Accept or ignore incoming connection requests, or withdraw pending invitations you sent.</p>
                </div>
                <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                  <button type="button" class="fpill ${networkRequestsTab === 'incoming' ? 'active' : ''}" onclick="networkRequestsTab='incoming'; renderCurrentPage()">Received (${incomingRequests.length})</button>
                  <button type="button" class="fpill ${networkRequestsTab === 'sent' ? 'active' : ''}" onclick="networkRequestsTab='sent'; renderCurrentPage()">Sent (${sentRequests.length})</button>
                </div>
              </div>
              ${networkRequestsTab === 'incoming' ? (
                incomingRequests.length ? `
                  <div style="display:grid; gap:0.55rem;">
                    ${incomingRequests.map((u) => {
                      const ini = (u.name || 'U').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
                      const subMeta = u.role === 'staff'
                        ? `${u.designation || 'Faculty'} · Dept. ${u.branch}`
                        : u.role === 'admin'
                          ? `Placement Cell · ${u.branch}`
                          : `${u.branch} · ${u.cgpa} CGPA`;
                      return `
                        <div class="inv-row" data-incoming-id="${escapeHtml(u.id)}">
                          <div style="display:flex; gap:0.65rem; align-items:center; min-width:0; flex:1;">
                            <div class="avatar-sm" style="overflow:hidden; cursor:pointer;" onclick="viewUserProfile('${escapeHtml(u.id)}')">
                              ${u.avatarUrl ? `<img src="${escapeHtml(u.avatarUrl)}" alt="${escapeHtml(u.name)}" style="width:100%; height:100%; object-fit:cover;" />` : escapeHtml(ini)}
                            </div>
                            <div style="min-width:0;">
                              <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                                <strong style="font-size:0.88rem; color:var(--primary); cursor:pointer;" onclick="viewUserProfile('${escapeHtml(u.id)}')">${escapeHtml(u.name)}</strong>
                                <span class="${roleBadgeClass(u.role)}">${roleLabelText(u)}</span>
                              </div>
                              <div style="font-size:0.73rem; color:var(--muted);">${escapeHtml(subMeta)}</div>
                              ${u.headline ? `<div style="font-size:0.74rem; color:var(--text); margin-top:2px;">${escapeHtml(u.headline)}</div>` : ''}
                            </div>
                          </div>
                          <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
                            <button type="button" class="btn btn-primary" style="padding:0.32rem 0.85rem; font-size:0.76rem;" onclick="respondConnectionRequest('${escapeHtml(u.id)}', 'accept')">${IC.check} Accept</button>
                            <button type="button" class="btn btn-ghost" style="padding:0.32rem 0.78rem; font-size:0.76rem;" onclick="respondConnectionRequest('${escapeHtml(u.id)}', 'ignore')">Ignore</button>
                          </div>
                        </div>`;
                    }).join('')}
                  </div>
                ` : '<div style="font-size:0.8rem; color:var(--muted); padding:0.4rem 0;">No pending connection invitations.</div>'
              ) : (
                sentRequests.length ? `
                  <div style="display:grid; gap:0.55rem;">
                    ${sentRequests.map((u) => {
                      const ini = (u.name || 'U').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
                      const subMeta = u.role === 'staff'
                        ? `${u.designation || 'Faculty'} · Dept. ${u.branch}`
                        : u.role === 'admin'
                          ? `Placement Cell · ${u.branch}`
                          : `${u.branch} · ${u.cgpa} CGPA`;
                      return `
                        <div class="inv-row" data-sent-id="${escapeHtml(u.id)}">
                          <div style="display:flex; gap:0.65rem; align-items:center; min-width:0; flex:1;">
                            <div class="avatar-sm" style="overflow:hidden; cursor:pointer;" onclick="viewUserProfile('${escapeHtml(u.id)}')">
                              ${u.avatarUrl ? `<img src="${escapeHtml(u.avatarUrl)}" alt="${escapeHtml(u.name)}" style="width:100%; height:100%; object-fit:cover;" />` : escapeHtml(ini)}
                            </div>
                            <div style="min-width:0;">
                              <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                                <strong style="font-size:0.88rem; color:var(--primary); cursor:pointer;" onclick="viewUserProfile('${escapeHtml(u.id)}')">${escapeHtml(u.name)}</strong>
                                <span class="${roleBadgeClass(u.role)}">${roleLabelText(u)}</span>
                                <span class="badge gold">Pending</span>
                              </div>
                              <div style="font-size:0.73rem; color:var(--muted);">${escapeHtml(subMeta)}</div>
                            </div>
                          </div>
                          <div style="display:flex; gap:0.4rem; align-items:center;">
                            <button type="button" class="btn btn-ghost" style="padding:0.32rem 0.78rem; font-size:0.76rem;" onclick="toggleConnect('${escapeHtml(u.id)}', 'withdraw')">Withdraw</button>
                          </div>
                        </div>`;
                    }).join('')}
                  </div>
                ` : '<div style="font-size:0.8rem; color:var(--muted); padding:0.4rem 0;">No outgoing pending connection requests.</div>'
              )}
            </div>
          ` : ''}
          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
              <div>
                <h2 style="margin:0 0 0.2rem; font-size:1.1rem;">ACET Staff &amp; Student Directory (${people.length})</h2>
                <p style="margin:0; font-size:0.8rem; color:var(--muted);">Real registered ACET faculty/staff, students, and Placement Cell officers.</p>
              </div>
              <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                <button class="fpill ${networkRoleFilter === 'all' ? 'active' : ''}" onclick="networkRoleFilter='all'; renderCurrentPage()">All (${networkUsers.length})</button>
                <button class="fpill ${networkRoleFilter === 'staff' ? 'active' : ''}" onclick="networkRoleFilter='staff'; renderCurrentPage()">Staff (${netStaff.length})</button>
                <button class="fpill ${networkRoleFilter === 'student' ? 'active' : ''}" onclick="networkRoleFilter='student'; renderCurrentPage()">Students (${netStu.length})</button>
                ${netAdm.length ? `<button class="fpill ${networkRoleFilter === 'admin' ? 'active' : ''}" onclick="networkRoleFilter='admin'; renderCurrentPage()">Admins (${netAdm.length})</button>` : ''}
              </div>
            </div>
            <div class="grid-3">
              ${people.map((u) => {
                const conn = connectedIds.has(u.id);
                const fol = followingIds.has(u.id);
                const ini = u.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
                const subMeta = u.role === 'staff'
                  ? `${u.designation || 'Faculty'} · Dept. ${u.branch}`
                  : u.role === 'admin'
                    ? `Placement Cell · ${u.branch}`
                    : `${u.branch} · ${u.cgpa} CGPA`;
                return `
                  <div class="card card-pad" style="margin:0; border:1px solid var(--border);">
                    <div style="display:flex; gap:0.6rem; align-items:center; margin-bottom:0.45rem;">
                      <div class="avatar-sm" style="overflow:hidden;">
                        ${u.avatarUrl ? `<img src="${escapeHtml(u.avatarUrl)}" alt="${escapeHtml(u.name)}" style="width:100%; height:100%; object-fit:cover;" />` : escapeHtml(ini)}
                      </div>
                      <div style="min-width:0; flex:1;">
                        <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                          <strong style="font-size:0.88rem;">${escapeHtml(u.name)}</strong>
                          <span class="${roleBadgeClass(u.role)}">${roleLabelText(u)}</span>
                        </div>
                        <div style="font-size:0.73rem; color:var(--muted);">${escapeHtml(subMeta)}</div>
                      </div>
                    </div>
                    <p style="margin:0 0 0.4rem; font-size:0.77rem; color:var(--muted);">${escapeHtml(u.headline)}</p>
                    <div style="font-size:0.72rem; color:var(--primary); font-weight:600; margin-bottom:0.5rem;">${u.connectionsCount ?? 0} connections · ${u.followersCount ?? 0} followers${u.role === 'student' ? ` · ${u.appliedCount} app(s)` : ''}</div>
                    <div style="display:grid; gap:0.35rem;">
                      <button class="btn btn-primary" style="width:100%;" onclick="viewUserProfile('${escapeHtml(u.id)}')">View Profile</button>
                      ${incomingRequestIds.has(u.id) ? `
                        <div style="display:flex; gap:0.35rem;">
                          ${renderConnectControlHtml(u.id, { defaultBtnClass: 'btn-outline', style: 'flex:1; padding:0.34rem 0.5rem; font-size:0.74rem;' })}
                        </div>
                        <button class="btn ${fol ? 'btn-green' : 'btn-ghost'}" style="width:100%; padding:0.34rem 0.5rem; font-size:0.74rem;" onclick="toggleFollowUser('${escapeHtml(u.id)}')">
                          ${fol ? `${IC.check} Following` : `${IC.plus} Follow`}
                        </button>
                      ` : `
                        <div class="grid-2" style="gap:0.35rem;">
                          ${renderConnectControlHtml(u.id, { defaultBtnClass: 'btn-outline', style: 'width:100%; padding:0.34rem 0.5rem; font-size:0.74rem;' })}
                          <button class="btn ${fol ? 'btn-green' : 'btn-ghost'}" style="width:100%; padding:0.34rem 0.5rem; font-size:0.74rem;" onclick="toggleFollowUser('${escapeHtml(u.id)}')">
                            ${fol ? `${IC.check} Following` : `${IC.plus} Follow`}
                          </button>
                        </div>
                      `}
                      ${u.linkedinUrl ? `<a href="${escapeHtml(u.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="width:100%; font-size:0.74rem; text-decoration:none;">LinkedIn Profile ↗</a>` : ''}
                    </div>
                  </div>`;
              }).join('') || '<div style="font-size:0.82rem; color:var(--muted);">No users match this category or search.</div>'}
            </div>
          </div>
        </main>
      </div>
    `;
    return;
  }

  if (currentPage === 'programmes') {
    const list = ACET_PROGRAMMES.filter((p) => (progFilter === 'all' || p.type === progFilter) && (!q || (p.title + p.code + p.desc).toLowerCase().includes(q)));
    root.innerHTML = `
      <div class="card card-pad">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
          <div>
            <h2 style="margin:0; font-size:1.2rem;">ACET Academic Programmes &amp; Research Centres</h2>
            <div style="font-size:0.81rem; color:var(--muted);">An Autonomous Institution · TNEA Code: 2763 · NAAC &amp; NBA Accredited (CSE, ECE, Civil, Mechatronics)</div>
          </div>
          <div style="display:flex; gap:0.35rem;">
            <button class="fpill ${progFilter === 'all' ? 'active' : ''}" onclick="progFilter='all'; renderCurrentPage()">All (11)</button>
            <button class="fpill ${progFilter === 'ug' ? 'active' : ''}" onclick="progFilter='ug'; renderCurrentPage()">UG (9)</button>
            <button class="fpill ${progFilter === 'phd' ? 'active' : ''}" onclick="progFilter='phd'; renderCurrentPage()">Ph.D. (2)</button>
          </div>
        </div>
        <div class="grid-3">
          ${list.map((p) => `
            <div class="card card-pad" style="margin:0; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
                <span class="badge">${escapeHtml(p.code)}</span>
                <span class="badge ${p.badge.includes('NBA') ? 'green' : ''}">${escapeHtml(p.badge)}</span>
              </div>
              <h3 style="margin:0 0 0.35rem; font-size:0.94rem;">${escapeHtml(p.title)}</h3>
              <p style="margin:0; font-size:0.8rem; color:var(--muted);">${escapeHtml(p.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
      ${renderLinkedInStripHtml()}
    `;
    return;
  }

  if (currentPage === 'campus') {
    const imgs = CAMPUS_GALLERY.filter((g) => !q || (g.title + g.sub).toLowerCase().includes(q));
    root.innerHTML = `
      <div class="card card-pad">
        <h2 style="margin:0 0 0.25rem; font-size:1.2rem;">Life @ Akshaya Campus Gallery &amp; Facilities</h2>
        <p style="margin:0 0 1rem; font-size:0.82rem; color:var(--muted);">Kinathukadavu, Coimbatore – 642 109 · Coding, Cyber, Robotics &amp; 3D Printing Clubs · NCC, NSS &amp; Hostels</p>
        <div class="grid-3">
          ${imgs.map((g) => `
            <div class="card" style="margin:0; border:1px solid var(--border);">
              <img src="${escapeHtml(g.img)}" alt="${escapeHtml(g.title)}" class="post-media" style="height:190px; border-top:none;"
                onclick="openLightbox('${escapeHtml(g.img)}', '${escapeHtml(g.title + ' — ' + g.sub)}')" />
              <div class="card-pad">
                <strong style="font-size:0.9rem;">${escapeHtml(g.title)}</strong>
                <div style="font-size:0.78rem; color:var(--muted); margin-top:0.2rem;">${escapeHtml(g.sub)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="grid-2" style="margin-top:0.9rem;">
        <div class="card card-pad" style="margin:0;">
          <h3 style="margin:0 0 0.45rem;">Contact Akshaya College of Engineering &amp; Technology</h3>
          <div style="display:grid; gap:0.45rem; font-size:0.82rem; color:var(--muted);">
            <div><strong>Address:</strong> Kinathukadavu, Coimbatore, Tamil Nadu – 642 109, India</div>
            <div><strong>TNEA Counselling Code:</strong> 2763 (An Autonomous Institution · Estd. 2009)</div>
            <div><strong>Phone:</strong> 04259-242570 -74 · <strong>Mobile:</strong> +91 9750911292, 9750911293, 9750911385</div>
            <div><strong>Email:</strong> info@acetcbe.edu.in · <strong>Website:</strong> www.acetcbe.edu.in</div>
          </div>
        </div>
        <div class="card card-pad" style="margin:0;">
          <h3 style="margin:0 0 0.45rem;">Admissions &amp; Placement Inquiry</h3>
          <form onsubmit="submitInquiry(event)" style="display:grid; gap:0.5rem;">
            <div class="grid-2" style="gap:0.45rem;">
              <input id="inqName" class="inp" required placeholder="Your Name" />
              <input id="inqPhone" class="inp" placeholder="Phone Number" />
            </div>
            <input id="inqEmail" class="inp" type="email" required placeholder="Email Address" />
            <input id="inqSubject" class="inp" required placeholder="Subject (e.g., TNEA 2763 / Placement Cell)" />
            <button type="submit" class="btn btn-primary" style="width:fit-content;">Send Inquiry</button>
            <div id="inqMsg" style="font-size:0.78rem; color:var(--green); font-weight:600;"></div>
          </form>
        </div>
      </div>
      ${renderLinkedInStripHtml()}
    `;
    return;
  }

  if (currentPage === 'ai-agent') {
    const filteredAgents = allAgents.filter((a) => !q || (a.name + ' ' + a.role + ' ' + a.focus).toLowerCase().includes(q));
    root.innerHTML = `
      <div class="layout-2col">
        <aside>
          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
              <strong style="font-size:0.94rem;">Connect AI Agent</strong>
              <span class="badge ${connectedApiKey ? 'green' : ''}">${connectedApiKey ? 'Gemini Live' : 'Local Engine'}</span>
            </div>
            <p style="margin:0 0 0.65rem; font-size:0.77rem; color:var(--muted);">
              Connect a <strong>Gemini API Key</strong> for Gemini 2.0 Flash responses, or use the built-in ACET Career Engine.
            </p>
            <div style="display:grid; gap:0.5rem;">
              <input id="geminiKeyInput" class="inp" type="password" value="${escapeHtml(connectedApiKey)}" placeholder="Paste Gemini API Key (optional)..." />
              <div style="display:flex; gap:0.45rem;">
                <button class="btn btn-primary" style="flex:1;" onclick="connectAgentKey()">Test &amp; Connect</button>
                <button class="btn btn-ghost" onclick="disconnectAgentKey()">Reset</button>
              </div>
              <div id="connectMsg" style="font-size:0.76rem; color:var(--green); font-weight:600;"></div>
            </div>
          </div>

          <div class="card card-pad">
            <strong style="font-size:0.94rem; display:block; margin-bottom:0.35rem;">Create New AI Agent</strong>
            <p style="margin:0 0 0.65rem; font-size:0.77rem; color:var(--muted);">
              Build a custom ACET AI Agent for placement prep, coding, or campus help.
            </p>
            <form onsubmit="createCustomAgent(event)" style="display:grid; gap:0.55rem;">
              <input id="newAgentName" class="inp" required placeholder="Agent Name (e.g., Zoho DSA Mentor)" />
              <input id="newAgentRole" class="inp" required placeholder="Role (e.g., Coding Interview Coach)" />
              <input id="newAgentFocus" class="inp" placeholder="Focus (e.g., Java, SQL, Puzzles)" />
              <textarea id="newAgentPrompt" class="inp" rows="3" required placeholder="System Prompt / Instructions..."></textarea>
              <button type="submit" class="btn btn-green" style="width:100%;">${IC.plus} Create &amp; Connect Agent</button>
            </form>
          </div>
        </aside>

        <main>
          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
              <h2 style="margin:0; font-size:1.1rem;">Messaging &amp; AI Agent Directory (${filteredAgents.length})</h2>
              <span style="font-size:0.77rem; color:var(--muted);">Select an agent to connect &amp; message</span>
            </div>
            <div class="grid-2">
              ${filteredAgents.map((a) => `
                <div class="agent-item ${a.id === activeAgentId ? 'active' : ''}" onclick="selectAgent('${escapeHtml(a.id)}')">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.25rem;">
                    <strong style="font-size:0.86rem;">${escapeHtml(a.name)}</strong>
                    <span class="badge ${a.badge === 'Custom' ? 'gold' : 'green'}">${escapeHtml(a.badge)}</span>
                  </div>
                  <div style="font-size:0.75rem; color:var(--muted); margin-bottom:0.25rem;">${escapeHtml(a.role)}</div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                    <span style="font-size:0.71rem; color:var(--primary); font-weight:600;">${escapeHtml(a.focus)}</span>
                    ${a.badge === 'Custom' ? `<button class="btn btn-ghost" style="padding:0.15rem 0.45rem; font-size:0.68rem;" onclick="event.stopPropagation(); deleteAgent('${escapeHtml(a.id)}')">Delete</button>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          ${renderChatWidgetHtml(true)}
        </main>
      </div>
    `;
    scrollChatBottom();
    return;
  }

  if (currentPage === 'admin') {
    if (!currentUser || currentUser.role !== 'admin') {
      root.innerHTML = `
        <div class="card card-pad" style="max-width:540px; margin:2rem auto; text-align:center;">
          <div style="color:var(--primary); margin-bottom:0.5rem;">${IC.shield}</div>
          <h2 style="margin:0 0 0.4rem;">Placement Officer Admin Panel</h2>
          <p style="margin:0 0 1rem; font-size:0.86rem; color:var(--muted);">
            Sign in with Placement Cell Administrator privileges to manage drives, student applications, user accounts, and campus inquiries.
          </p>
          <div style="display:flex; gap:0.6rem; justify-content:center; flex-wrap:wrap;">
            <a href="/login.html" class="btn btn-primary" style="text-decoration:none;">Sign in as Placement Admin</a>
            <button class="btn btn-outline" onclick="navigateTo('feed')">Return to Home Feed</button>
          </div>
        </div>
      `;
      return;
    }

    const staffCount = adminUsers.filter((u) => u.role === 'staff').length;
    const stuCount = adminUsers.filter((u) => u.role === 'student').length;
    const admCount = adminUsers.filter((u) => u.role === 'admin').length;
    const filteredAdminUsers = adminUsers.filter((u) => adminUserFilter === 'all' || u.role === adminUserFilter);

    root.innerHTML = `
      <div class="card card-pad">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <span style="color:var(--primary);">${IC.shield}</span>
              <h2 style="margin:0; font-size:1.2rem;">ACET Placement Officer Admin Panel</h2>
              <span class="badge gold">Admin Console</span>
            </div>
            <div style="font-size:0.8rem; color:var(--muted); margin-top:2px;">
              Signed in as <strong>${escapeHtml(currentUser.name)}</strong> (${escapeHtml(currentUser.email)})
            </div>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button class="btn btn-outline" onclick="loadAdminData()">Refresh Data</button>
            <button class="btn btn-primary" onclick="openNewDriveModal()">${IC.plus} Post Drive</button>
            <button class="btn btn-outline" onclick="openUserModal('staff')">${IC.plus} Add Staff</button>
            <button class="btn btn-green" onclick="openUserModal('student')">${IC.plus} Add Student</button>
          </div>
        </div>
        ${adminStatusMsg ? `<div style="margin-top:0.65rem; font-size:0.8rem; font-weight:600; color:var(--green);">${escapeHtml(adminStatusMsg)}</div>` : ''}
      </div>

      <div class="grid-5" style="margin-bottom:0.9rem;">
        <div class="kpi-card">
          <div style="font-size:0.74rem; color:var(--muted); font-weight:600;">Placement Drives</div>
          <div class="kpi-val">${allDrives.length}</div>
        </div>
        <div class="kpi-card">
          <div style="font-size:0.74rem; color:var(--muted); font-weight:600;">Student Applications</div>
          <div class="kpi-val">${allApplications.length}</div>
        </div>
        <div class="kpi-card">
          <div style="font-size:0.74rem; color:var(--muted); font-weight:600;">Registered Users</div>
          <div class="kpi-val">${adminUsers.length}</div>
          <div style="font-size:0.7rem; color:var(--muted);">${staffCount} staff · ${stuCount} students · ${admCount} admin</div>
        </div>
        <div class="kpi-card">
          <div style="font-size:0.74rem; color:var(--muted); font-weight:600;">Campus Inquiries</div>
          <div class="kpi-val">${adminInquiries.length}</div>
        </div>
        <div class="kpi-card">
          <div style="font-size:0.74rem; color:var(--muted); font-weight:600;">Feed Posts / AI Agents</div>
          <div class="kpi-val">${allPosts.length} / ${allAgents.length}</div>
        </div>
      </div>

      <div class="card card-pad">
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-bottom:1rem;">
          <button class="fpill ${adminTab === 'applications' ? 'active' : ''}" onclick="adminTab='applications'; renderCurrentPage()">Applications (${allApplications.length})</button>
          <button class="fpill ${adminTab === 'drives' ? 'active' : ''}" onclick="adminTab='drives'; renderCurrentPage()">Placement Drives (${allDrives.length})</button>
          <button class="fpill ${adminTab === 'users' ? 'active' : ''}" onclick="adminTab='users'; renderCurrentPage()">User Accounts (${adminUsers.length})</button>
          <button class="fpill ${adminTab === 'inquiries' ? 'active' : ''}" onclick="adminTab='inquiries'; renderCurrentPage()">Inquiries (${adminInquiries.length})</button>
          <button class="fpill ${adminTab === 'posts' ? 'active' : ''}" onclick="adminTab='posts'; renderCurrentPage()">Feed Moderation (${allPosts.length}${deletedPosts.length ? ` · ${deletedPosts.length} Trash` : ''})</button>
        </div>

        ${adminTab === 'applications' ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Student</th><th>Email</th><th>Contact No.</th><th>Company</th><th>Branch &amp; CGPA</th><th>Resume</th><th>LinkedIn</th><th>Submitted</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${allApplications.length ? allApplications.map((a) => `
                  <tr>
                    <td><strong>${escapeHtml(a.name)}</strong></td>
                    <td>${escapeHtml(a.email)}</td>
                    <td>${a.phone ? `<a href="tel:${escapeHtml(a.phone)}" style="color:var(--primary); font-weight:600; text-decoration:none;">${escapeHtml(a.phone)}</a>` : '—'}</td>
                    <td>${escapeHtml(a.company)}</td>
                    <td>${escapeHtml(a.branch)} · ${escapeHtml(a.cgpa)}</td>
                    <td>${a.resumeUrl ? `<a href="${escapeHtml(a.resumeUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; text-decoration:none;" title="${escapeHtml(a.resumeName || 'Resume')}">Resume ↗</a>` : '—'}</td>
                    <td>${(a.linkedinUrl || studentProfile.linkedinUrl) ? `<a href="${escapeHtml(a.linkedinUrl || studentProfile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; text-decoration:none;">LinkedIn ↗</a>` : '—'}</td>
                    <td>${escapeHtml((a.submittedAt || '').slice(0, 10))}</td>
                    <td>
                      <select class="inp" style="padding:0.28rem 0.45rem; font-size:0.76rem; width:auto;" onchange="updateApplicationStatus('${escapeHtml(a.id)}', this.value)">
                        ${['Submitted', 'Shortlisted', 'Interviewing', 'Selected', 'Rejected'].map((st) =>
                          `<option value="${st}" ${(a.status || 'Submitted') === st ? 'selected' : ''}>${st}</option>`
                        ).join('')}
                      </select>
                    </td>
                    <td>
                      <button type="button" class="btn btn-ghost" style="padding:0.24rem 0.55rem; font-size:0.74rem; color:var(--red);" onclick="deleteApplication('${escapeHtml(a.id)}')">Remove</button>
                    </td>
                  </tr>
                `).join('') : `<tr><td colspan="10" style="color:var(--muted); text-align:center; padding:1.2rem;">No student applications submitted yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${adminTab === 'drives' ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Company &amp; Role</th><th>Package</th><th>Min CGPA</th><th>Branches</th><th>Date &amp; Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${allDrives.map((d) => `
                  <tr>
                    <td>
                      <div style="display:flex; align-items:center; gap:0.5rem;">
                        ${d.logoUrl
                          ? `<img src="${escapeHtml(d.logoUrl)}" alt="${escapeHtml(d.company)}" style="width:32px; height:32px; object-fit:contain; border-radius:6px; border:1px solid var(--border); background:#ffffff; padding:2px; flex-shrink:0;" />`
                          : `<div class="avatar-sm" style="width:32px; height:32px; border-radius:6px; font-size:0.7rem;">${escapeHtml(d.company.slice(0, 2).toUpperCase())}</div>`}
                        <div><strong>${escapeHtml(d.company)}</strong><div style="font-size:0.74rem; color:var(--muted);">${escapeHtml(d.role)} · ${escapeHtml(d.location)}</div></div>
                      </div>
                    </td>
                    <td><strong>${escapeHtml(d.package)}</strong></td>
                    <td>${escapeHtml(d.minCgpa)}</td>
                    <td>${(d.branches || []).map((b) => `<span class="badge">${escapeHtml(b)}</span>`).join(' ')}</td>
                    <td>${escapeHtml(d.date)} · <span class="badge green">${escapeHtml(d.status)}</span></td>
                    <td style="white-space:nowrap;">
                      <button class="btn btn-ghost" style="padding:0.25rem 0.55rem; font-size:0.74rem;" onclick="openEditDriveModal('${escapeHtml(d.id)}')">${IC.edit} Edit</button>
                      <button class="btn btn-ghost" style="padding:0.25rem 0.6rem; font-size:0.74rem; color:var(--red);" onclick="deleteDriveAdmin('${escapeHtml(d.id)}')">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${adminTab === 'users' ? `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.85rem;">
            <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
              <button class="fpill ${adminUserFilter === 'all' ? 'active' : ''}" onclick="adminUserFilter='all'; renderCurrentPage()">All Users (${adminUsers.length})</button>
              <button class="fpill ${adminUserFilter === 'staff' ? 'active' : ''}" onclick="adminUserFilter='staff'; renderCurrentPage()">Staff / Faculty (${staffCount})</button>
              <button class="fpill ${adminUserFilter === 'student' ? 'active' : ''}" onclick="adminUserFilter='student'; renderCurrentPage()">Students (${stuCount})</button>
              <button class="fpill ${adminUserFilter === 'admin' ? 'active' : ''}" onclick="adminUserFilter='admin'; renderCurrentPage()">Placement Admins (${admCount})</button>
            </div>
            <div style="display:flex; gap:0.4rem;">
              <button class="btn btn-outline" style="padding:0.3rem 0.72rem; font-size:0.75rem;" onclick="openUserModal('staff')">${IC.plus} Add Staff</button>
              <button class="btn btn-green" style="padding:0.3rem 0.72rem; font-size:0.75rem;" onclick="openUserModal('student')">${IC.plus} Add Student</button>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Category</th><th>Department &amp; Details</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${filteredAdminUsers.length ? filteredAdminUsers.map((u) => {
                  const detailText = u.role === 'staff'
                    ? `${u.branch} · ${u.designation || 'Faculty / Staff'}${u.employeeId ? ` (${u.employeeId})` : ''}`
                    : u.role === 'admin'
                      ? `${u.branch} · ${u.designation || 'Placement Officer'}`
                      : `${u.branch} · ${u.cgpa} CGPA`;
                  return `
                  <tr>
                    <td><strong>${escapeHtml(u.name)}</strong></td>
                    <td>${escapeHtml(u.email)}</td>
                    <td><span class="${roleBadgeClass(u.role)}">${roleLabelText(u)}</span></td>
                    <td>${escapeHtml(detailText)}</td>
                    <td style="white-space:nowrap;">
                      <button class="btn btn-ghost" style="padding:0.25rem 0.55rem; font-size:0.74rem;" onclick="viewUserProfile('${escapeHtml(u.id)}')">View Profile</button>
                      <button class="btn btn-outline" style="padding:0.25rem 0.55rem; font-size:0.74rem;" onclick="openResetPasswordModal('${escapeHtml(u.id)}')">Reset Password</button>
                      ${u.id === currentUser.id
                        ? '<span style="font-size:0.74rem; color:var(--muted); margin-left:0.35rem;">Current session</span>'
                        : `<button class="btn btn-ghost" style="padding:0.25rem 0.6rem; font-size:0.74rem; color:var(--red);" onclick="deleteUserAdmin('${escapeHtml(u.id)}')">Remove</button>`}
                    </td>
                  </tr>`;
                }).join('') : `<tr><td colspan="5" style="color:var(--muted); text-align:center; padding:1.2rem;">No ${adminUserFilter === 'all' ? 'users' : adminUserFilter} accounts found yet. Click "+ Add Staff" or "+ Add Student" above.</td></tr>`}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${adminTab === 'inquiries' ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Received</th></tr>
              </thead>
              <tbody>
                ${adminInquiries.length ? adminInquiries.map((inq) => `
                  <tr>
                    <td><strong>${escapeHtml(inq.name)}</strong></td>
                    <td>${escapeHtml(inq.email)}</td>
                    <td>${escapeHtml(inq.phone || '—')}</td>
                    <td>${escapeHtml(inq.subject)}</td>
                    <td>${escapeHtml((inq.createdAt || '').slice(0, 10))}</td>
                  </tr>
                `).join('') : `<tr><td colspan="5" style="color:var(--muted); text-align:center; padding:1.2rem;">No admissions or placement inquiries yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${adminTab === 'posts' ? `
          ${renderUndoDeleteBannerHtml()}
          <div style="display:grid; gap:0.6rem; margin-bottom:1.1rem;">
            ${allPosts.map((p) => `
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; padding:0.75rem; border:1px solid var(--border); border-radius:8px; background:var(--surface-alt);">
                <div>
                  <strong style="font-size:0.86rem;">${escapeHtml(p.author)}</strong> · <span class="badge">${escapeHtml(p.category)}</span>
                  <div style="font-size:0.8rem; margin-top:0.25rem;">${escapeHtml(p.text)}</div>
                </div>
                <button class="btn btn-ghost" style="padding:0.25rem 0.6rem; font-size:0.74rem; color:var(--red);" onclick="deletePostAdmin('${escapeHtml(p.id)}')">Remove</button>
              </div>
            `).join('') || '<div style="color:var(--muted);">No active feed posts.</div>'}
          </div>
          <div style="padding-top:0.9rem; border-top:1px solid var(--border);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.6rem;">
              <strong style="font-size:0.9rem;">Removed Posts / Recovery Trash (${deletedPosts.length})</strong>
              <span style="font-size:0.75rem; color:var(--muted);">Recover accidentally removed posts back to the live Home Feed</span>
            </div>
            <div style="display:grid; gap:0.6rem;">
              ${deletedPosts.map((dp) => `
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap; padding:0.75rem; border:1px dashed var(--border); border-radius:8px; background:var(--surface);">
                  <div style="flex:1; min-width:220px;">
                    <div style="font-size:0.8rem;">
                      <strong>${escapeHtml(dp.author)}</strong> · <span class="badge">${escapeHtml(dp.category)}</span>
                      <span style="color:var(--muted); margin-left:0.35rem;">Removed ${escapeHtml((dp.deletedAt || '').slice(0, 10) || 'recently')}${dp.deletedBy ? ` by ${escapeHtml(dp.deletedBy)}` : ''}</span>
                    </div>
                    <div style="font-size:0.8rem; margin-top:0.25rem; color:var(--text);">${escapeHtml((dp.text || '').slice(0, 220))}${(dp.text || '').length > 220 ? '...' : ''}</div>
                  </div>
                  <div style="display:flex; gap:0.4rem; align-items:center;">
                    <button type="button" class="btn btn-primary btn-compact" onclick="restorePost('${escapeHtml(dp.id)}')">Recover Post</button>
                    <button type="button" class="btn btn-ghost btn-compact" style="color:var(--red);" onclick="deletePost('${escapeHtml(dp.id)}', true)">Delete Forever</button>
                  </div>
                </div>
              `).join('') || '<div style="font-size:0.8rem; color:var(--muted);">Trash is empty. Removed posts appear here so you can recover them anytime.</div>'}
            </div>
          </div>
        ` : ''}
      </div>
    `;
    return;
  }

  if (currentPage === 'profile') {
    const p = profileData;
    if (!p) {
      root.innerHTML = `<div class="card card-pad">Loading LinkedIn Profile...</div>`;
      return;
    }
    if (p._notFound) {
      root.innerHTML = `
        <div class="card card-pad" style="max-width:520px; margin:2rem auto; text-align:center;">
          <h2 style="margin:0 0 0.4rem;">User Profile Not Found</h2>
          <p style="margin:0 0 1rem; font-size:0.84rem; color:var(--muted);">This account may have been removed or replaced in User Accounts.</p>
          <div style="display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="navigateTo('feed')">Return to Home Feed</button>
            <button class="btn btn-outline" onclick="navigateTo('network')">Browse My Network</button>
          </div>
        </div>
      `;
      return;
    }
    const initials = p.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const dash = p.dashboard || { profileViews: 0, postImpressions: 0, searchAppearances: 0 };
    const expList = p.experience || [];
    const eduList = p.education || [];
    const certList = p.certifications || [];
    const svcList = p.services || [];
    const skillList = p.skills || [];
    const appList = p.connectedApps || ['GitHub', 'Docker', 'AWS'];
    const fmName = (p.featuredMentor && p.featuredMentor.mentorName) || '';
    const isMentorTab = profileView === 'mentor' || profileView === 'user-mentor';
    const profileRole = p.role || (profileIsOther ? networkUsers.find((u) => u.id === viewedUserId)?.role : currentUser?.role) || '';
    const hideMentorUi = !isMentorTab && (profileRole === 'staff' || profileRole === 'admin');
    const rawMentorName = isMentorTab ? (p.name || currentMentorName) : (fmName || currentMentorName);
    const activeMentorLabel = rawMentorName.toLowerCase().includes('mentor') ? rawMentorName : `${rawMentorName} (Mentor)`;
    const cleanLi = cleanLinkedinUrl(p.linkedinUrl);
    const mentorDirectLink = cleanLinkedinUrl(
      isMentorTab ? (p.linkedinUrl || currentMentorLinkedin) : ((p.featuredMentor && p.featuredMentor.linkedinUrl) || currentMentorLinkedin)
    );
    const mapsHref = p.location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location)}` : '';
    const matchIds = new Set([p.id, p.linkedUserId].filter(Boolean));
    const isAdminActivity = currentUser?.role === 'admin' && !profileIsOther && profileView === 'default';
    const userPosts = allPosts.filter((post) =>
      (post.ownerId && matchIds.has(post.ownerId)) ||
      (!post.ownerId && (post.author === p.name || isAdminActivity))
    );
    const userProjects = userPosts.filter((post) => post.category === 'Student Project' || Boolean(post.project?.title));
    const userDeletedPosts = (!profileIsOther && currentUser)
      ? deletedPosts.filter((dp) =>
          (isAdminActivity && !profileIsOther) ||
          (dp.ownerId && matchIds.has(dp.ownerId)) ||
          dp.author === p.name ||
          dp.deletedById === currentUser.id
        )
      : [];
    const userComments = [];
    allPosts.forEach((post) => {
      (post.comments || []).forEach((c) => {
        if ((c.userId && matchIds.has(c.userId)) || c.user === p.name) {
          userComments.push({ post, comment: c });
        }
      });
    });
    const baseFollowingUsers = (p.followingPreview || []).map((u) => ({ ...u, isFeedAuthor: false }));
    const existingFollowNames = new Set(baseFollowingUsers.map((u) => (u.name || '').toLowerCase()));
    const knownUserNames = new Set([
      ...(currentUser ? [currentUser.name] : []),
      ...networkUsers.map((u) => u.name)
    ].map((n) => String(n || '').toLowerCase()));
    const feedAuthorFollows = (!profileIsOther && profileView === 'default')
      ? [...followingAuthors].filter((a) => {
          const low = String(a).toLowerCase();
          return !existingFollowNames.has(low) && !knownUserNames.has(low);
        }).map((a) => ({
          id: '', name: a, role: 'page', headline: 'ACET Campus Feed Author', isFeedAuthor: true
        }))
      : [];
    const userFollowingList = [...baseFollowingUsers, ...feedAuthorFollows];

    root.innerHTML = `
      <div class="profile-grid">
        <main>
          <!-- Profile Hero Card -->
          <section class="card">
            <div style="height:150px; position:relative; overflow:hidden; background:linear-gradient(135deg,#0a2540,#0a66c2);">
              <img src="${escapeHtml(p.bannerUrl || './images/institute.jpg')}" alt="Profile Banner" style="width:100%; height:100%; object-fit:cover; opacity:${p.bannerUrl && p.bannerUrl !== './images/institute.jpg' ? '0.92' : '0.42'}; display:block;" />
              ${profileEditable ? `<button class="btn btn-outline" style="position:absolute; top:10px; right:10px; padding:0.24rem 0.65rem; font-size:0.72rem; background:rgba(255,255,255,0.92);" onclick="openProfileSectionModal('photo')">${IC.photo} Update Photo / Banner</button>` : ''}
            </div>
            <div class="card-pad" style="padding-top:0;">
              <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:0.75rem; margin-top:-46px; position:relative; z-index:2; margin-bottom:0.7rem;">
                <div style="position:relative; width:94px; height:94px; flex-shrink:0;">
                  <div onclick="${profileEditable ? "openProfileSectionModal('photo')" : 'openContactInfoModal()'}" title="${profileEditable ? 'Click to upload profile photo' : escapeHtml(p.name)}" style="width:94px; height:94px; border-radius:50%; background:linear-gradient(135deg,#0a66c2,#004182); color:#fff; border:4px solid var(--surface); display:grid; place-items:center; font-size:1.65rem; font-weight:800; box-shadow:var(--shadow); overflow:hidden; cursor:pointer;">
                    ${p.avatarUrl ? `<img src="${escapeHtml(p.avatarUrl)}" alt="${escapeHtml(p.name)}" style="width:100%; height:100%; object-fit:cover; display:block;" />` : escapeHtml(initials)}
                  </div>
                  ${profileEditable ? `<button type="button" onclick="openProfileSectionModal('photo')" title="Upload Profile Photo" style="position:absolute; right:0; bottom:0; width:30px; height:30px; border-radius:50%; border:2px solid var(--surface); background:var(--primary); color:#fff; display:grid; place-items:center; cursor:pointer; box-shadow:var(--shadow);">${IC.edit}</button>` : ''}
                </div>
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center; padding-top:0.35rem;">
                  ${profileIsOther ? `
                    <button class="btn ${profileView === 'user' ? 'btn-primary' : 'btn-outline'}" style="font-size:0.75rem;" onclick="viewUserProfile('${escapeHtml(viewedUserId)}')">User Profile</button>
                    ${!hideMentorUi ? `<button class="btn ${profileView === 'user-mentor' ? 'btn-primary' : 'btn-outline'}" style="font-size:0.75rem;" onclick="viewUserMentor('${escapeHtml(viewedUserId)}')">${escapeHtml(activeMentorLabel)}</button>` : ''}
                    ${currentUser ? `<button class="btn btn-ghost" style="font-size:0.75rem;" onclick="openMyProfile()">← My Profile</button>` : ''}
                  ` : `
                    ${currentUser ? `
                      <button class="btn ${profileView === 'default' ? 'btn-primary' : 'btn-outline'}" style="font-size:0.75rem;" onclick="openMyProfile()">My Profile</button>
                    ` : ''}
                    ${!hideMentorUi ? `<button class="btn ${profileView === 'mentor' ? 'btn-primary' : 'btn-outline'}" style="font-size:0.75rem;" onclick="switchProfileView('mentor')">${escapeHtml(activeMentorLabel)}</button>` : ''}
                    ${profileEditable && !hideMentorUi ? `<button class="btn btn-outline" style="font-size:0.75rem;" onclick="openProfileSectionModal('featured_mentor')">${IC.plus} ${profileView === 'mentor' ? 'Create / Sync Mentor' : 'Mentor Setup'}</button>` : ''}
                    ${profileEditable ? `<button class="btn btn-outline" style="font-size:0.75rem;" onclick="openProfileSectionModal('header')">${IC.edit} Edit Profile</button>` : ''}
                  `}
                </div>
              </div>

              <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                <h1 style="margin:0; font-size:1.35rem;">${escapeHtml(p.name)}</h1>
                ${p.pronouns ? `<span style="font-size:0.8rem; color:var(--muted);">(${escapeHtml(p.pronouns)})</span>` : ''}
                ${IC.verified}
              </div>
              <p style="margin:0.35rem 0 0.55rem; font-size:0.9rem; font-weight:500;">${escapeHtml(p.headline)}</p>
              <div class="profile-meta-row">
                ${p.location ? `
                  <span class="profile-meta-item">
                    ${IC.pin}
                    <a href="${escapeHtml(mapsHref)}" target="_blank" rel="noopener noreferrer" class="meta-link" title="View location on Google Maps" style="color:var(--text); font-weight:500;">${escapeHtml(p.location)}</a>
                    ${profileEditable ? `<button type="button" onclick="openProfileSectionModal('header', -1, 'pfLocation')" title="Edit Location" style="border:none; background:transparent; color:var(--primary); cursor:pointer; padding:0 2px; display:inline-flex; align-items:center;">${IC.edit}</button>` : ''}
                  </span>
                ` : (profileEditable ? `<button type="button" class="btn btn-ghost" style="padding:0.15rem 0.5rem; font-size:0.74rem;" onclick="openProfileSectionModal('header', -1, 'pfLocation')">${IC.pin} Add Location</button>` : '')}
                ${p.institution ? `<span class="profile-meta-item">${IC.campus} ${escapeHtml(p.institution)}</span>` : ''}
                <a href="#" onclick="openContactInfoModal(); return false;" class="meta-link">Contact info</a>
                ${cleanLi ? `<a href="${escapeHtml(cleanLi)}" target="_blank" rel="noopener noreferrer" class="meta-link">LinkedIn Profile ↗</a>` : ''}
              </div>
              <div class="profile-meta-row" style="margin-bottom:0.85rem; gap:0.35rem 0.65rem;">
                <button type="button" class="stat-link" onclick="openNetworkViewModal('connections')">
                  <strong>${escapeHtml(p.connectionsCount ?? p.connections ?? 0)}</strong> connections
                </button>
                <span style="color:var(--muted);">·</span>
                <button type="button" class="stat-link" onclick="openNetworkViewModal('followers')">
                  <strong>${escapeHtml(p.followersCount ?? p.followers ?? 0)}</strong> followers
                </button>
              </div>

              ${profileEditable ? `
                <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
                  <button class="btn btn-primary" onclick="openProfileSectionModal('experience')">${IC.plus} Add Internship / Experience</button>
                  <button class="btn btn-outline" onclick="openProfileSectionModal('education')">Add Education</button>
                  <button class="btn btn-outline" onclick="openProfileSectionModal('certification')">Add Certification</button>
                  <button class="btn btn-outline" onclick="openProfileSectionModal('skill')">Add Skill</button>
                  <button class="btn btn-outline" onclick="openProfileSectionModal('service')">Add Service</button>
                </div>
              ` : `
                <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
                  ${profileIsOther ? `
                    <span class="badge">Read-Only User Profile</span>
                    ${renderConnectControlHtml(p.id, { defaultBtnClass: 'btn-primary' })}
                    <button class="btn ${followingIds.has(p.id) ? 'btn-green' : 'btn-outline'}" onclick="toggleFollowUser('${escapeHtml(p.id)}')">
                      ${followingIds.has(p.id) ? `${IC.check} Following` : `${IC.plus} Follow`}
                    </button>
                    ${currentUser ? `<button class="btn btn-outline" onclick="openMyProfile()">← My Profile</button>` : ''}
                  ` : `
                    ${!currentUser ? `<a href="/login.html" class="btn btn-primary" style="text-decoration:none;">Sign in to create &amp; edit your profile</a>` : `<span class="badge">Read-Only Profile</span>`}
                  `}
                  <button class="btn btn-outline" onclick="openContactInfoModal()">View Contact Info</button>
                </div>
              `}
            </div>
          </section>

          ${!profileIsOther ? `
          <!-- Dashboard -->
          <section class="card card-pad dash-card">
            <div class="dash-head">
              <div>
                <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                  <h2 style="margin:0; font-size:1.06rem;">Dashboard</h2>
                  <span class="badge green"><span class="live-dot"></span> Live Synced</span>
                  <span class="badge">Private to you</span>
                </div>
                <div style="font-size:0.75rem; color:var(--muted); margin-top:3px;">Click any metric card to inspect live viewers, post impressions &amp; search insights</div>
              </div>
              <div class="dash-actions">
                <button type="button" class="btn btn-ghost btn-compact" onclick="refreshDashboardAnalytics()">Refresh</button>
                <button type="button" class="btn btn-outline btn-compact" onclick="openAnalyticsModal('views')">Insights</button>
                ${currentUser && currentUser.role === 'admin' && profileEditable ? `<button type="button" class="btn btn-ghost btn-compact" onclick="openProfileSectionModal('dashboard')">${IC.edit} Edit</button>` : ''}
              </div>
            </div>
            <div class="dashboard-grid">
              <button type="button" class="kpi-card kpi-clickable" onclick="openAnalyticsModal('views')">
                <div class="kpi-top">
                  <span class="kpi-lbl"><span class="kpi-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></span>Profile views</span>
                  <span class="kpi-link">View →</span>
                </div>
                <div class="kpi-val">${escapeHtml(dash.profileViews ?? 0)}</div>
                <div class="kpi-sub">${(dash.recentViewers || []).length} recent viewer(s) tracked</div>
              </button>
              <button type="button" class="kpi-card kpi-clickable" onclick="openAnalyticsModal('posts')">
                <div class="kpi-top">
                  <span class="kpi-lbl"><span class="kpi-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-6"/></svg></span>Post impressions</span>
                  <span class="kpi-link">View →</span>
                </div>
                <div class="kpi-val">${escapeHtml(dash.postImpressions ?? 0)}</div>
                <div class="kpi-sub">${escapeHtml(dash.postsCount ?? 0)} post(s) · ${escapeHtml(dash.totalLikes ?? 0)} like(s) · ${escapeHtml(dash.totalComments ?? 0)} comment(s)</div>
              </button>
              <button type="button" class="kpi-card kpi-clickable" onclick="openAnalyticsModal('search')">
                <div class="kpi-top">
                  <span class="kpi-lbl"><span class="kpi-ico">${IC.search}</span>Search appearances</span>
                  <span class="kpi-link">View →</span>
                </div>
                <div class="kpi-val">${escapeHtml(dash.searchAppearances ?? 0)}</div>
                <div class="kpi-sub">Recruiter &amp; directory searches</div>
              </button>
            </div>
          </section>
          ` : ''}

          <!-- About -->
          <section class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
              <h2 style="margin:0; font-size:1.05rem;">About</h2>
              ${profileEditable ? `<button class="btn btn-ghost" style="padding:0.22rem 0.65rem; font-size:0.74rem;" onclick="openProfileSectionModal('about')">${IC.edit} Edit</button>` : ''}
            </div>
            <p style="margin:0; font-size:0.86rem; white-space:pre-wrap; line-height:1.55;">${escapeHtml(p.about)}</p>
          </section>

          <!-- Services -->
          <section class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem; gap:0.4rem; flex-wrap:wrap;">
              <h2 style="margin:0; font-size:1.05rem;">Services (${svcList.length})</h2>
              ${profileEditable ? `
                <div style="display:flex; gap:0.35rem;">
                  <button class="btn btn-ghost" style="padding:0.22rem 0.6rem; font-size:0.74rem;" onclick="openProfileSectionModal('services_edit')">${IC.edit} Edit</button>
                  <button class="btn btn-outline" style="padding:0.22rem 0.65rem; font-size:0.74rem;" onclick="openProfileSectionModal('service')">${IC.plus} Add Service</button>
                </div>
              ` : ''}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
              ${svcList.map((svc, idx) => `
                <span class="badge" style="padding:0.32rem 0.7rem; font-size:0.78rem; display:inline-flex; align-items:center; gap:6px;">
                  ${escapeHtml(svc)}
                  ${profileEditable ? `<button type="button" style="border:none; background:transparent; color:var(--muted); cursor:pointer; font-weight:700; padding:0;" onclick="removeProfileItem('services', ${idx})">×</button>` : ''}
                </span>
              `).join('') || '<span style="font-size:0.8rem; color:var(--muted);">No services listed yet.</span>'}
            </div>
          </section>

          <!-- Activity -->
          <section class="card card-pad" id="profileActivitySection">
            <div class="act-head">
              <div>
                <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                  <h2 style="margin:0; font-size:1.06rem;">Activity</h2>
                  <span class="badge green"><span class="live-dot"></span> Live Synced</span>
                </div>
                <button type="button" class="stat-link" style="font-size:0.76rem; margin-top:3px;" onclick="openNetworkViewModal('followers')">${escapeHtml(p.followersCount ?? p.followers ?? 0)} followers</button>
              </div>
              <div class="dash-actions">
                <button type="button" class="btn btn-ghost btn-compact" onclick="refreshDashboardAnalytics()">Refresh</button>
                ${profileEditable && !profileIsOther ? `<button type="button" class="btn btn-primary btn-compact" onclick="openPostModal()">${IC.plus} Create a post</button>` : ''}
              </div>
            </div>
            ${!profileIsOther ? renderUndoDeleteBannerHtml() : ''}
            ${profileEditable && !profileIsOther ? `
              <div style="padding:0.75rem; border:1px solid var(--border); border-radius:10px; background:var(--surface-alt); margin-bottom:0.85rem;">
                <div style="display:flex; align-items:center; gap:0.65rem;">
                  <div class="composer-avatar" style="width:38px; height:38px; font-size:0.78rem; cursor:default;">
                    ${p.avatarUrl ? `<img src="${escapeHtml(p.avatarUrl)}" alt="${escapeHtml(p.name)}" />` : escapeHtml(initials)}
                  </div>
                  <button type="button" class="composer-trigger" style="height:38px; font-size:0.8rem;" onclick="openPostModal()">Add a post to your Activity...</button>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-top:0.55rem;">
                  <button type="button" class="btn btn-outline btn-compact" onclick="openPostModal('image')">${IC.photo} <span>Upload Image</span></button>
                  <button type="button" class="btn btn-outline btn-compact" onclick="openPostModal('project')">${IC.code} <span>Upload Project</span></button>
                  <button type="button" class="btn btn-outline btn-compact" onclick="openPostModal('document')">${IC.file} <span>Add Document</span></button>
                </div>
              </div>
            ` : ''}
            <div class="act-tabs">
              <button type="button" class="fpill ${profileActivityTab === 'posts' ? 'active' : ''}" onclick="profileActivityTab='posts'; renderCurrentPage()">Posts (${userPosts.length})</button>
              <button type="button" class="fpill ${profileActivityTab === 'comments' ? 'active' : ''}" onclick="profileActivityTab='comments'; renderCurrentPage()">Comments (${userComments.length})</button>
              <button type="button" class="fpill ${profileActivityTab === 'following' ? 'active' : ''}" onclick="profileActivityTab='following'; renderCurrentPage()">Following (${userFollowingList.length})</button>
              <button type="button" class="fpill ${profileActivityTab === 'projects' ? 'active' : ''}" onclick="profileActivityTab='projects'; renderCurrentPage()">Projects (${userProjects.length})</button>
              ${!profileIsOther && currentUser ? `<button type="button" class="fpill ${profileActivityTab === 'trash' ? 'active' : ''}" onclick="profileActivityTab='trash'; renderCurrentPage()">Trash (${userDeletedPosts.length})</button>` : ''}
            </div>
            <div class="act-list">
              ${profileActivityTab === 'posts' || profileActivityTab === 'projects' ? (
                (profileActivityTab === 'projects' ? userProjects : userPosts).map((ap) => {
                  const apLiked = isPostLikedByMe(ap);
                  const apAvatar = getPostAuthorAvatar(ap) || p.avatarUrl || '';
                  const celLabel = typeof ap.celebration === 'string' ? ap.celebration : (ap.celebration && ap.celebration.label);
                  const vidUrl = typeof ap.video === 'string' ? ap.video : (ap.video && ap.video.url);
                  return `
                  <div class="act-card">
                    <div class="act-card-top">
                      <div style="display:flex; align-items:center; gap:0.5rem; font-size:0.75rem; color:var(--muted);">
                        <div class="avatar-sm" style="width:28px; height:28px; font-size:0.68rem; overflow:hidden;">
                          ${apAvatar ? `<img src="${escapeHtml(apAvatar)}" alt="${escapeHtml(ap.author)}" style="width:100%; height:100%; object-fit:cover; display:block;" />` : escapeHtml((ap.author || 'U').slice(0, 2).toUpperCase())}
                        </div>
                        <span><strong style="color:var(--text);">${escapeHtml(ap.author)}</strong> · <span class="badge">${escapeHtml(ap.category)}</span> · ${escapeHtml(ap.time)}</span>
                      </div>
                      <span style="font-size:0.72rem; color:var(--primary); font-weight:700;">${escapeHtml((Number(ap.impressions) || 0) + (Number(ap.likes) || 0) + (ap.comments || []).length)} impressions</span>
                    </div>
                    ${celLabel ? `<div><span class="badge green" style="font-size:0.72rem;">Milestone · ${escapeHtml(celLabel)}</span></div>` : ''}
                    <div style="font-size:0.84rem; line-height:1.45; white-space:pre-wrap; overflow-wrap:anywhere;">${escapeHtml((ap.text || '').slice(0, 320))}${(ap.text || '').length > 320 ? '...' : ''}</div>
                    ${ap.image ? `<img src="${escapeHtml(ap.image)}" alt="Post image" onclick="openLightbox('${escapeJsAttr(ap.image)}', '${escapeJsAttr(ap.author)}')" style="width:100%; max-height:240px; object-fit:cover; border-radius:8px; border:1px solid var(--border); cursor:pointer;" />` : ''}
                    ${vidUrl ? `<video src="${escapeHtml(vidUrl)}" controls preload="metadata" style="width:100%; max-height:240px; border-radius:8px; background:#000;"></video>` : ''}
                    ${ap.document?.url ? `<div style="font-size:0.76rem; color:var(--primary); font-weight:600;">${IC.file} <a href="${escapeHtml(ap.document.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); text-decoration:none;">${escapeHtml(ap.document.name || 'Attached Document')} ↗</a></div>` : ''}
                    ${ap.project?.title ? `<div style="font-size:0.76rem; color:var(--primary); font-weight:700;">${IC.code} Project: ${escapeHtml(ap.project.title)}</div>` : ''}
                    <div class="act-card-foot">
                      <div style="display:flex; gap:0.5rem; align-items:center;">
                        <button type="button" class="btn btn-ghost btn-compact" style="color:${apLiked ? 'var(--primary)' : 'var(--muted)'}; font-weight:${apLiked ? '700' : '600'};" onclick="likePost('${escapeHtml(ap.id)}')">${IC.like} ${ap.likes || 0} like(s)</button>
                        <button type="button" class="btn btn-ghost btn-compact" style="color:${isCommentsOpenForPost(ap) ? 'var(--primary)' : 'var(--muted)'};" onclick="toggleComments('${escapeHtml(ap.id)}', 'act-cinput-')">${IC.comment} ${(ap.comments || []).length} comment(s)</button>
                      </div>
                      <div class="profile-item-actions">
                        ${canManagePost(ap) ? `
                          <button type="button" class="btn btn-ghost btn-compact" onclick="openEditPostModal('${escapeHtml(ap.id)}')">${IC.edit} Edit</button>
                          <button type="button" class="btn btn-ghost btn-compact" style="color:var(--red);" onclick="deletePost('${escapeHtml(ap.id)}')">${IC.trash} Remove</button>
                        ` : ''}
                        <button type="button" class="btn btn-outline btn-compact" onclick="openPostFromActivity('${escapeHtml(ap.id)}')">View in Feed →</button>
                      </div>
                    </div>
                    <div class="comments-drawer ${isCommentsOpenForPost(ap) ? 'open' : ''}" id="act-comments-${escapeHtml(ap.id)}" style="margin-top:0.5rem; border-radius:8px;">
                      <div style="display:grid; gap:0.45rem; margin-bottom:0.55rem;">
                        ${renderCommentsListHtml(ap.comments || [])}
                      </div>
                      <div style="display:flex; gap:0.4rem;">
                        <input id="act-cinput-${escapeHtml(ap.id)}" class="inp" placeholder="Add a comment..." onkeydown="if(event.key==='Enter') addComment('${escapeHtml(ap.id)}', 'act-cinput-')" />
                        <button type="button" class="btn btn-primary btn-compact" style="border-radius:8px;" onclick="addComment('${escapeHtml(ap.id)}', 'act-cinput-')">Post</button>
                      </div>
                    </div>
                  </div>
                `;
                }).join('') || `
                  <div class="act-empty">
                    <span>No ${profileActivityTab} yet.</span>
                    ${profileEditable && !profileIsOther ? `<button type="button" class="btn btn-outline btn-compact" onclick="openPostModal('${profileActivityTab === 'projects' ? 'project' : ''}')">${IC.plus} Create ${profileActivityTab === 'projects' ? 'a project' : 'a post'}</button>` : ''}
                  </div>`
              ) : profileActivityTab === 'comments' ? (
                userComments.slice(0, 30).map(({ post, comment }) => `
                  <div class="act-card">
                    <div class="act-card-top" style="font-size:0.74rem; color:var(--muted);">
                      <span><strong>${escapeHtml(p.name)}</strong> commented on <strong>${escapeHtml(post.author)}</strong>’s post</span>
                      ${comment.createdAt ? `<span>${escapeHtml(comment.createdAt.slice(0, 10))}</span>` : ''}
                    </div>
                    <div style="font-size:0.84rem; font-weight:500; padding:0.45rem 0.65rem; border-left:3px solid var(--primary); background:var(--surface); border-radius:6px; overflow-wrap:anywhere;">“${escapeHtml(comment.text)}”</div>
                    <div class="act-card-foot">
                      <span>Post: ${escapeHtml((post.text || '').slice(0, 95))}${(post.text || '').length > 95 ? '...' : ''}</span>
                      <button type="button" class="btn btn-outline btn-compact" onclick="openPostFromActivity('${escapeHtml(post.id)}')">Open Post →</button>
                    </div>
                  </div>
                `).join('') || `
                  <div class="act-empty">
                    <span>No comments yet. Comment on any Feed post and it will sync here live.</span>
                    <button type="button" class="btn btn-outline btn-compact" onclick="navigateTo('feed')">Explore Home Feed →</button>
                  </div>`
              ) : profileActivityTab === 'trash' && !profileIsOther && currentUser ? (
                userDeletedPosts.map((dp) => `
                  <div class="act-card" style="border-style:dashed;">
                    <div class="act-card-top">
                      <div style="font-size:0.75rem; color:var(--muted);"><strong>${escapeHtml(dp.author)}</strong> · <span class="badge">${escapeHtml(dp.category)}</span> · Removed ${escapeHtml((dp.deletedAt || '').slice(0, 10) || 'recently')}</div>
                    </div>
                    <div style="font-size:0.84rem; line-height:1.45; overflow-wrap:anywhere;">${escapeHtml((dp.text || '').slice(0, 220))}${(dp.text || '').length > 220 ? '...' : ''}</div>
                    ${dp.project?.title ? `<div style="font-size:0.76rem; color:var(--primary); font-weight:700;">Project: ${escapeHtml(dp.project.title)}</div>` : ''}
                    <div class="act-card-foot">
                      <span>Moved to Trash${dp.deletedBy ? ` by ${escapeHtml(dp.deletedBy)}` : ''}</span>
                      <div class="profile-item-actions">
                        <button type="button" class="btn btn-primary btn-compact" onclick="restorePost('${escapeHtml(dp.id)}')">Recover Post</button>
                        <button type="button" class="btn btn-ghost btn-compact" style="color:var(--red);" onclick="deletePost('${escapeHtml(dp.id)}', true)">Delete Forever</button>
                      </div>
                    </div>
                  </div>
                `).join('') || `
                  <div class="act-empty">
                    <span>Trash is empty. Removed posts stay here so you can recover them anytime.</span>
                  </div>`
              ) : (
                userFollowingList.map((fu) => `
                  <div class="act-follow-card">
                    <div style="display:flex; gap:0.65rem; align-items:center; min-width:0; flex:1;">
                      <div class="avatar-sm" style="width:40px; height:40px; font-size:0.76rem; overflow:hidden;">
                        ${fu.avatarUrl ? `<img src="${escapeHtml(fu.avatarUrl)}" alt="${escapeHtml(fu.name)}" style="width:100%; height:100%; object-fit:cover;" />` : escapeHtml((fu.name || 'U').slice(0, 2).toUpperCase())}
                      </div>
                      <div style="min-width:0; flex:1;">
                        <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                          <strong style="font-size:0.86rem;">${escapeHtml(fu.name)}</strong>
                          <span class="${fu.isFeedAuthor ? 'badge' : roleBadgeClass(fu.role)}">${fu.isFeedAuthor ? 'Feed Page' : roleLabelText(fu)}</span>
                        </div>
                        <div style="font-size:0.74rem; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(fu.designation || fu.branch || '')}${fu.headline ? ` · ${escapeHtml(fu.headline)}` : ''}</div>
                      </div>
                    </div>
                    <div class="profile-item-actions" style="align-self:center;">
                      ${fu.id ? `<button type="button" class="btn btn-outline btn-compact" onclick="viewUserProfile('${escapeHtml(fu.id)}')">View Profile</button>` : ''}
                      ${!profileIsOther ? `
                        <button type="button" class="btn btn-ghost btn-compact" onclick="${fu.id ? `toggleFollowUser('${escapeHtml(fu.id)}')` : `toggleFollowAuthor('${escapeHtml(fu.name)}')`}">Following ✓</button>
                      ` : ''}
                    </div>
                  </div>
                `).join('') || `
                  <div class="act-empty">
                    <span>Not following anyone yet. Follow Staff, Students, or Placement officers in My Network.</span>
                    <button type="button" class="btn btn-outline btn-compact" onclick="navigateTo('network')">Open My Network →</button>
                  </div>`
              )}
            </div>
            <div style="margin-top:0.75rem; padding-top:0.6rem; border-top:1px solid var(--border); text-align:center;">
              <button type="button" class="btn btn-ghost" style="font-size:0.78rem; width:100%;" onclick="navigateTo('${profileActivityTab === 'following' ? 'network' : 'feed'}')">
                ${profileActivityTab === 'following' ? 'Discover More People in My Network →' : 'Show all activity in Home Feed →'}
              </button>
            </div>
          </section>

          <!-- Experience & Internship Experience -->
          <section class="card card-pad">
            <div class="profile-sec-head">
              <h2 style="margin:0; font-size:1.05rem;">Experience &amp; Internships (${expList.length})</h2>
              ${profileEditable ? `<button type="button" class="btn btn-outline btn-compact" onclick="openProfileSectionModal('experience')">${IC.plus} Add</button>` : ''}
            </div>
            <div style="display:grid; gap:0.9rem;">
              ${expList.map((ex, idx) => `
                <div class="profile-item-row" style="${idx ? 'padding-top:0.85rem; border-top:1px solid var(--border);' : ''}">
                  <div class="avatar-sm" style="border-radius:8px;">${escapeHtml((ex.company || 'AC').slice(0, 2).toUpperCase())}</div>
                  <div class="profile-item-body">
                    <div class="profile-item-head">
                      <div class="profile-item-info">
                        <strong style="font-size:0.92rem; display:block;">${escapeHtml(ex.title)}</strong>
                        <div style="font-size:0.81rem; font-weight:600; margin-top:1px;">${escapeHtml(ex.company)} · <span class="badge ${ex.type === 'Internship' ? 'gold' : 'green'}">${escapeHtml(ex.type || 'Full-time')}</span></div>
                        <div style="font-size:0.75rem; color:var(--muted); margin-top:2px;">${escapeHtml(ex.period)}${ex.location ? ` · ${escapeHtml(ex.location)}` : ''}</div>
                      </div>
                      ${profileEditable ? `
                        <div class="profile-item-actions">
                          <button type="button" class="btn btn-ghost btn-compact" onclick="openProfileSectionModal('experience', ${idx})">${IC.edit} Edit</button>
                          <button type="button" class="btn btn-ghost btn-compact" style="color:var(--red);" onclick="removeProfileItem('experience', ${idx})">${IC.trash} Remove</button>
                        </div>
                      ` : ''}
                    </div>
                    ${ex.desc ? `<p style="margin:0.45rem 0 0.4rem; font-size:0.82rem; white-space:pre-wrap; line-height:1.45;">${escapeHtml(ex.desc)}</p>` : ''}
                    ${(ex.skills || []).length ? `<div style="display:flex; flex-wrap:wrap; gap:0.3rem;">${ex.skills.map((s) => `<span class="badge">${escapeHtml(s)}</span>`).join('')}</div>` : ''}
                  </div>
                </div>
              `).join('') || '<div style="font-size:0.8rem; color:var(--muted);">No experience or internships added yet.</div>'}
            </div>
          </section>

          <!-- Education -->
          <section class="card card-pad">
            <div class="profile-sec-head">
              <h2 style="margin:0; font-size:1.05rem;">Education (${eduList.length})</h2>
              ${profileEditable ? `<button type="button" class="btn btn-outline btn-compact" onclick="openProfileSectionModal('education')">${IC.plus} Add</button>` : ''}
            </div>
            <div style="display:grid; gap:0.85rem;">
              ${eduList.map((ed, idx) => `
                <div class="profile-item-row" style="${idx ? 'padding-top:0.8rem; border-top:1px solid var(--border);' : ''}">
                  <div class="avatar-sm" style="border-radius:8px;">${IC.edu}</div>
                  <div class="profile-item-body">
                    <div class="profile-item-head">
                      <div class="profile-item-info">
                        <strong style="font-size:0.91rem; display:block;">${escapeHtml(ed.school)}</strong>
                        <div style="font-size:0.81rem; margin-top:1px;">${escapeHtml(ed.degree)}</div>
                        <div style="font-size:0.75rem; color:var(--muted); margin-top:2px;">${escapeHtml(ed.period)}${ed.grade ? ` · ${escapeHtml(ed.grade)}` : ''}</div>
                      </div>
                      ${profileEditable ? `
                        <div class="profile-item-actions">
                          <button type="button" class="btn btn-ghost btn-compact" onclick="openProfileSectionModal('education', ${idx})">${IC.edit} Edit</button>
                          <button type="button" class="btn btn-ghost btn-compact" style="color:var(--red);" onclick="removeProfileItem('education', ${idx})">${IC.trash} Remove</button>
                        </div>
                      ` : ''}
                    </div>
                    ${ed.activities ? `<p style="margin:0.4rem 0 0; font-size:0.79rem; color:var(--muted);"><strong>Activities &amp; societies:</strong> ${escapeHtml(ed.activities)}</p>` : ''}
                  </div>
                </div>
              `).join('') || '<div style="font-size:0.8rem; color:var(--muted);">No education added yet.</div>'}
            </div>
          </section>

          <!-- Licenses & Certifications -->
          <section class="card card-pad">
            <div class="profile-sec-head">
              <h2 style="margin:0; font-size:1.05rem;">Licenses &amp; Certifications (${certList.length})</h2>
              ${profileEditable ? `<button type="button" class="btn btn-outline btn-compact" onclick="openProfileSectionModal('certification')">${IC.plus} Add</button>` : ''}
            </div>
            <div style="display:grid; gap:0.75rem;">
              ${certList.map((c, idx) => `
                <div class="profile-item-row" style="${idx ? 'padding-top:0.7rem; border-top:1px solid var(--border);' : ''}">
                  <div class="avatar-sm" style="border-radius:8px; background:var(--pill-bg); color:var(--primary);">${IC.award}</div>
                  <div class="profile-item-body">
                    <div class="profile-item-head">
                      <div class="profile-item-info">
                        <strong style="font-size:0.89rem; display:block;">${escapeHtml(c.name)}</strong>
                        <div style="font-size:0.79rem; color:var(--muted); margin-top:1px;">${escapeHtml(c.issuer)}${c.date ? ` · Issued ${escapeHtml(c.date)}` : ''}</div>
                        ${c.credentialUrl ? `<a href="${escapeHtml(c.credentialUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.76rem; color:var(--primary); font-weight:600; text-decoration:none; display:inline-block; margin-top:3px;">Show credential ↗</a>` : ''}
                      </div>
                      ${profileEditable ? `
                        <div class="profile-item-actions">
                          <button type="button" class="btn btn-ghost btn-compact" onclick="openProfileSectionModal('certification', ${idx})">${IC.edit} Edit</button>
                          <button type="button" class="btn btn-ghost btn-compact" style="color:var(--red);" onclick="removeProfileItem('certifications', ${idx})">${IC.trash} Remove</button>
                        </div>
                      ` : ''}
                    </div>
                  </div>
                </div>
              `).join('') || '<div style="font-size:0.8rem; color:var(--muted);">No certifications added yet.</div>'}
            </div>
          </section>

          <!-- Skills -->
          <section class="card card-pad">
            <div class="profile-sec-head" style="margin-bottom:0.65rem;">
              <h2 style="margin:0; font-size:1.05rem;">Skills (${skillList.length})</h2>
              ${profileEditable ? `
                <div class="profile-item-actions">
                  <button type="button" class="btn btn-ghost btn-compact" onclick="openProfileSectionModal('skills_edit')">${IC.edit} Edit</button>
                  <button type="button" class="btn btn-outline btn-compact" onclick="openProfileSectionModal('skill')">${IC.plus} Add Skill</button>
                </div>
              ` : ''}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
              ${skillList.map((sk, idx) => `
                <span class="badge green" style="padding:0.32rem 0.72rem; font-size:0.78rem; display:inline-flex; align-items:center; gap:6px;">
                  ${escapeHtml(sk)}
                  ${profileEditable ? `<button type="button" style="border:none; background:transparent; color:var(--green); cursor:pointer; font-weight:700; padding:0;" onclick="removeProfileItem('skills', ${idx})">×</button>` : ''}
                </span>
              `).join('') || '<span style="font-size:0.8rem; color:var(--muted);">No skills added yet.</span>'}
            </div>
          </section>
        </main>

        <aside>
          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
              <strong style="font-size:0.86rem;">Public Profile &amp; LinkedIn</strong>
              ${profileEditable ? `<button class="btn btn-ghost" style="padding:0.15rem 0.45rem; font-size:0.71rem;" onclick="openProfileSectionModal('public_url')">${IC.edit} Edit</button>` : ''}
            </div>
            <div style="font-size:0.75rem; color:var(--muted); word-break:break-all; margin-bottom:0.45rem;">${escapeHtml(p.publicUrl || 'www.acetcbe.edu.in')}</div>
            ${p.linkedinUrl ? `
              <div style="margin-bottom:0.55rem;">
                <a href="${escapeHtml(p.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; font-size:0.74rem; text-decoration:none;">Open LinkedIn Profile ↗</a>
              </div>
            ` : ''}
            <strong style="font-size:0.86rem; display:block; margin-bottom:0.2rem;">Profile language</strong>
            <div style="font-size:0.78rem; color:var(--muted);">${escapeHtml(p.language || 'English')}</div>
          </div>

          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
              <strong style="font-size:0.88rem;">Connected Apps &amp; Tools</strong>
              ${profileEditable ? `<button class="btn btn-ghost" style="padding:0.15rem 0.45rem; font-size:0.71rem;" onclick="openProfileSectionModal('apps_edit')">${IC.edit} Edit</button>` : ''}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
              ${appList.map((appName) => `<span class="badge">${escapeHtml(appName)}</span>`).join('')}
            </div>
          </div>

          ${!hideMentorUi ? `
          <div class="card card-pad">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
              <strong style="font-size:0.88rem;">${escapeHtml((p.featuredMentor && p.featuredMentor.title) || 'Featured Mentor & Community')}</strong>
              ${profileEditable ? `<button class="btn btn-ghost" style="padding:0.15rem 0.45rem; font-size:0.71rem;" onclick="openProfileSectionModal('featured_mentor')">${IC.edit} Edit</button>` : ''}
            </div>
            <p style="margin:0 0 0.55rem; font-size:0.76rem; color:var(--muted);">
              ${escapeHtml((p.featuredMentor && p.featuredMentor.description) || "Explore ACET's Cloud & DevOps Mentor profile or network with placed alumni.")}
            </p>
            <div style="display:grid; gap:0.4rem;">
              <button class="btn btn-outline" style="font-size:0.75rem;" onclick="switchProfileView('mentor')">View ${escapeHtml((p.featuredMentor && p.featuredMentor.mentorName) || currentMentorName)}</button>
              ${mentorDirectLink ? `<a href="${escapeHtml(mentorDirectLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size:0.75rem; text-decoration:none;">Mentor Profile Link ↗</a>` : ''}
              ${profileEditable ? `<button class="btn btn-primary" style="font-size:0.75rem;" onclick="openProfileSectionModal('featured_mentor')">${IC.plus} Create / Sync Mentor</button>` : ''}
              <button class="btn btn-ghost" style="font-size:0.75rem;" onclick="navigateTo('network')">Explore My Network →</button>
            </div>
          </div>
          ` : ''}
        </aside>
      </div>
    `;
  }
}

function scrollChatBottom() {
  const box = document.getElementById('chatBox');
  if (box) box.scrollTop = box.scrollHeight;
}

function votePoll(idx) {
  if (campusPoll.votedIdx !== null) return;
  campusPoll.votedIdx = idx;
  campusPoll.options[idx].votes += 1;
  saveStatePrefs();
  renderCurrentPage();
}

function openPostFromActivity(postId) {
  openCommentPostIds.add(postId);
  collapsedCommentPostIds.delete(postId);
  feedFilter = 'all';
  navigateTo('feed');
  setTimeout(() => {
    const el = document.getElementById(`post-${postId}`) || document.getElementById(`comments-${postId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 60);
}

async function toggleFollowAuthor(author, ownerId = '') {
  const targetId = ownerId || (networkUsers.find((u) => u.name === author)?.id || '');
  if (targetId) {
    if (!requireSignedIn()) return;
    if (currentUser && targetId === currentUser.id) return;
    await toggleFollowUser(targetId);
    if (followingIds.has(targetId)) followingAuthors.add(author);
    else followingAuthors.delete(author);
    saveStatePrefs();
    return;
  }
  if (followingAuthors.has(author)) followingAuthors.delete(author);
  else followingAuthors.add(author);
  saveStatePrefs();
  renderCurrentPage();
}

function selectAgent(id) {
  activeAgentId = id;
  const ag = getActiveAgent();
  chatMessages.push({ role: 'bot', text: `Connected to ${ag.name} (${ag.role}). Focus: ${ag.focus}.` });
  renderCurrentPage();
}

async function connectAgentKey() {
  const val = document.getElementById('geminiKeyInput').value.trim();
  const msg = document.getElementById('connectMsg');
  connectedApiKey = val;
  if (val) sessionStorage.setItem('acet_gemini_key', val);
  else sessionStorage.removeItem('acet_gemini_key');
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ message: 'Show upcoming drives', agentId: activeAgentId, apiKey: connectedApiKey, studentProfile })
    });
    const data = await res.json();
    agentConnectionStatus = data.mode === 'gemini-live' ? 'Gemini 2.0 Flash Live' : 'Connected (ACET Career Engine)';
    if (msg) msg.textContent = `Verified! Mode: ${data.mode}`;
  } catch {
    if (msg) msg.textContent = 'Connected using ACET Career Engine.';
  }
  renderCurrentPage();
}

function disconnectAgentKey() {
  connectedApiKey = '';
  sessionStorage.removeItem('acet_gemini_key');
  agentConnectionStatus = 'Connected (ACET Career Engine)';
  renderCurrentPage();
}

async function createCustomAgent(e) {
  e.preventDefault();
  if (!requireSignedIn()) return;
  const payload = {
    name: document.getElementById('newAgentName').value.trim(),
    role: document.getElementById('newAgentRole').value.trim(),
    focus: document.getElementById('newAgentFocus').value.trim() || 'ACET Career Coaching',
    systemPrompt: document.getElementById('newAgentPrompt').value.trim()
  };
  const res = await apiFetch('/api/agents', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok) return;
  const created = await res.json();
  allAgents.unshift(created);
  activeAgentId = created.id;
  pushNotif(`Created custom AI Agent: ${created.name}`);
  chatMessages.push({ role: 'bot', text: `Created & connected "${created.name}" (${created.role})!` });
  renderCurrentPage();
}

async function deleteAgent(id) {
  const res = await apiFetch(`/api/agents/${id}`, { method: 'DELETE' });
  if (!res.ok) return;
  allAgents = allAgents.filter((a) => a.id !== id);
  if (activeAgentId === id) activeAgentId = allAgents[0]?.id || 'agt-placement';
  renderCurrentPage();
}

function quickAsk(txt) {
  const inp = document.getElementById('chatInput');
  if (inp) { inp.value = txt; sendChat(); }
}

async function sendChat() {
  const inp = document.getElementById('chatInput');
  const text = inp ? inp.value.trim() : '';
  if (!text) return;
  chatMessages.push({ role: 'user', text });
  inp.value = '';
  renderCurrentPage();
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ message: text, agentId: activeAgentId, apiKey: connectedApiKey, studentProfile })
    });
    const data = await res.json();
    agentConnectionStatus = data.mode === 'gemini-live' ? 'Gemini 2.0 Flash Live' : 'Connected (ACET Career Engine)';
    chatMessages.push({ role: 'bot', text: data.reply || data.error });
  } catch {
    chatMessages.push({ role: 'bot', text: 'Unable to reach AI coach.' });
  }
  renderCurrentPage();
}

function updateNetworkInvBadge() {
  const badge = document.getElementById('invBadge');
  if (!badge) return;
  const count = currentUser ? incomingRequestIds.size : 0;
  badge.textContent = count;
  badge.style.display = count ? 'grid' : 'none';
}

function syncNetworkStateFromPayload(data) {
  if (!data || typeof data !== 'object') return false;
  const sig = () => JSON.stringify([
    networkUsers.map((u) => u.id).sort(),
    [...connectedIds].sort(),
    [...incomingRequestIds].sort(),
    [...sentRequestIds].sort(),
    [...followingIds].sort()
  ]);
  const prevSig = sig();
  if (Array.isArray(data.users)) networkUsers = data.users;
  if (Array.isArray(data.connectedIds)) connectedIds = new Set(data.connectedIds);
  if (Array.isArray(data.followingIds)) followingIds = new Set(data.followingIds);
  if (Array.isArray(data.incomingRequestIds)) incomingRequestIds = new Set(data.incomingRequestIds);
  if (Array.isArray(data.sentRequestIds)) sentRequestIds = new Set(data.sentRequestIds);
  if (Array.isArray(data.incomingRequests)) incomingRequests = data.incomingRequests;
  if (Array.isArray(data.sentRequests)) sentRequests = data.sentRequests;
  if (typeof data.connectionsCount === 'number') {
    studentProfile.connectionsCount = data.connectionsCount;
  }
  updateNetworkInvBadge();
  return prevSig !== sig();
}

async function refreshNetworkState(silent = false) {
  try {
    const res = await fetch('/api/network', { headers: authHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    const changed = syncNetworkStateFromPayload(data);
    if (changed) {
      buildNotifications();
      if (!silent || currentPage === 'network' || currentPage === 'profile' || currentPage === 'feed') {
        renderCurrentPage();
      }
      if (currentUser && currentPage === 'profile') {
        loadProfileData(profileView || 'default', viewedUserId);
      }
    }
  } catch {}
}

function renderConnectControlHtml(userId, opts = {}) {
  const safeId = escapeHtml(userId);
  const styleAttr = opts.style ? ` style="${escapeHtml(opts.style)}"` : '';
  const defCls = opts.defaultBtnClass || 'btn-outline';
  if (currentUser && connectedIds.has(userId)) {
    return `<button type="button" class="btn btn-green"${styleAttr} title="Connected (click to remove connection)" onclick="toggleConnect('${safeId}', 'disconnect')">${IC.check} Connected</button>`;
  }
  if (currentUser && incomingRequestIds.has(userId)) {
    const flexStyle = opts.style ? ` style="${escapeHtml(opts.style)}"` : '';
    return `<button type="button" class="btn btn-primary"${flexStyle} onclick="respondConnectionRequest('${safeId}', 'accept')">${IC.check} Accept</button>` +
      `<button type="button" class="btn btn-ghost"${flexStyle} onclick="respondConnectionRequest('${safeId}', 'ignore')">Ignore</button>`;
  }
  if (currentUser && sentRequestIds.has(userId)) {
    return `<button type="button" class="btn btn-pending"${styleAttr} title="Request sent (click to withdraw)" onclick="toggleConnect('${safeId}', 'withdraw')">Pending</button>`;
  }
  return `<button type="button" class="btn ${defCls}"${styleAttr} onclick="toggleConnect('${safeId}', 'connect')">${IC.plus} Connect</button>`;
}

async function toggleConnect(id, action = '') {
  if (!requireSignedIn()) return;
  const res = await apiFetch('/api/network/connect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetUserId: id, ...(action ? { action } : {}) })
  });
  if (res.ok) {
    const data = await res.json();
    syncNetworkStateFromPayload(data);
    buildNotifications();
    if (currentPage === 'profile') {
      await loadProfileData(profileView, viewedUserId);
    } else {
      renderCurrentPage();
      if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
    }
  }
}

async function respondConnectionRequest(targetUserId, decision) {
  if (!requireSignedIn()) return;
  const res = await apiFetch('/api/network/requests/respond', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetUserId, decision })
  });
  if (res.ok) {
    const data = await res.json();
    readNotifIds.add(`connreq:${targetUserId}`);
    saveReadNotifs();
    syncNetworkStateFromPayload(data);
    buildNotifications();
    if (currentPage === 'profile') {
      await loadProfileData(profileView, viewedUserId);
    } else {
      renderCurrentPage();
      if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
    }
  }
}

async function toggleFollowUser(id) {
  if (!requireSignedIn()) return;
  const res = await apiFetch('/api/network/follow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetUserId: id })
  });
  if (res.ok) {
    const data = await res.json();
    followingIds = new Set(data.followingIds || []);
    networkUsers = networkUsers.map((u) =>
      u.id === id && typeof data.targetFollowersCount === 'number'
        ? { ...u, following: followingIds.has(u.id), followersCount: data.targetFollowersCount }
        : { ...u, following: followingIds.has(u.id) }
    );
    if (currentPage === 'profile') {
      await loadProfileData(profileView, viewedUserId);
    } else {
      renderCurrentPage();
      if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
    }
  }
}

let activeNetViewTab = 'connections';
function openNetworkViewModal(tab = 'connections') {
  if (!profileData) return;
  activeNetViewTab = tab === 'followers' ? 'followers' : 'connections';
  renderNetworkViewModal();
  document.getElementById('networkViewModal').style.display = 'grid';
}
function closeNetworkViewModal() {
  document.getElementById('networkViewModal').style.display = 'none';
}
function renderNetworkViewModal() {
  const p = profileData;
  if (!p) return;
  const conns = p.connectionsPreview || [];
  const fols = p.followersPreview || [];
  document.getElementById('netViewModalTitle').textContent = `${p.name} — Network`;
  document.getElementById('netViewTabs').innerHTML = `
    <button type="button" class="fpill ${activeNetViewTab === 'connections' ? 'active' : ''}" onclick="activeNetViewTab='connections'; renderNetworkViewModal()">Connections (${conns.length})</button>
    <button type="button" class="fpill ${activeNetViewTab === 'followers' ? 'active' : ''}" onclick="activeNetViewTab='followers'; renderNetworkViewModal()">Followers (${fols.length})</button>
  `;
  const rows = activeNetViewTab === 'connections' ? conns : fols;
  document.getElementById('netViewList').innerHTML = rows.length ? rows.map((u) => `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; padding:0.55rem 0.7rem; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border);">
      <div style="display:flex; gap:0.55rem; align-items:center; min-width:0;">
        <div class="avatar-sm" style="width:36px; height:36px; font-size:0.75rem; overflow:hidden;">
          ${u.avatarUrl ? `<img src="${escapeHtml(u.avatarUrl)}" alt="${escapeHtml(u.name)}" style="width:100%; height:100%; object-fit:cover;" />` : escapeHtml((u.name || 'U').slice(0, 2).toUpperCase())}
        </div>
        <div style="min-width:0;">
          <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
            <strong style="font-size:0.84rem;">${escapeHtml(u.name)}</strong>
            <span class="${roleBadgeClass(u.role)}">${roleLabelText(u)}</span>
          </div>
          <div style="font-size:0.72rem; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(u.designation || u.branch || '')}${u.headline ? ` · ${escapeHtml(u.headline)}` : ''}</div>
        </div>
      </div>
      <button type="button" class="btn btn-outline" style="padding:0.22rem 0.6rem; font-size:0.73rem;" onclick="closeNetworkViewModal(); viewUserProfile('${escapeHtml(u.id)}')">View Profile</button>
    </div>
  `).join('') : `<div style="padding:0.85rem; text-align:center; font-size:0.82rem; color:var(--muted);">No ${activeNetViewTab} yet. Connect or follow users in <a href="#/network" onclick="closeNetworkViewModal(); navigateTo('network'); return false;" style="color:var(--primary); font-weight:600;">My Network</a>.</div>`;
}

async function refreshDashboardAnalytics() {
  try {
    const pr = await fetch('/api/posts');
    if (pr.ok) allPosts = await pr.json();
  } catch {}
  await loadProfileData(profileView, viewedUserId);
}

let activeAnalyticsTab = 'views';
function openAnalyticsModal(tab = 'views') {
  if (!profileData) return;
  activeAnalyticsTab = ['views', 'posts', 'search'].includes(tab) ? tab : 'views';
  renderAnalyticsModal();
  document.getElementById('analyticsModal').style.display = 'grid';
}
function closeAnalyticsModal() {
  document.getElementById('analyticsModal').style.display = 'none';
}
function renderAnalyticsModal() {
  const p = profileData;
  if (!p) return;
  const dash = p.dashboard || {};
  const isAdminUser = Boolean(currentUser && currentUser.role === 'admin');
  document.getElementById('analyticsModalTitle').textContent = `${p.name} — Dashboard Analytics`;
  document.getElementById('analyticsTabs').innerHTML = `
    <button type="button" class="fpill ${activeAnalyticsTab === 'views' ? 'active' : ''}" onclick="activeAnalyticsTab='views'; renderAnalyticsModal()">Profile Views (${dash.profileViews ?? 0})</button>
    <button type="button" class="fpill ${activeAnalyticsTab === 'posts' ? 'active' : ''}" onclick="activeAnalyticsTab='posts'; renderAnalyticsModal()">Post Impressions (${dash.postImpressions ?? 0})</button>
    <button type="button" class="fpill ${activeAnalyticsTab === 'search' ? 'active' : ''}" onclick="activeAnalyticsTab='search'; renderAnalyticsModal()">Search Appearances (${dash.searchAppearances ?? 0})</button>
  `;
  const bodyEl = document.getElementById('analyticsBody');
  if (activeAnalyticsTab === 'views') {
    const viewers = dash.recentViewers || [];
    bodyEl.innerHTML = `
      <div class="grid-2" style="gap:0.5rem;">
        <div class="contact-row">
          <span class="contact-lbl">Total Profile Views</span>
          <strong style="font-size:1.2rem; color:var(--primary);">${escapeHtml(dash.profileViews ?? 0)} view(s)</strong>
          <span style="font-size:0.72rem; color:var(--muted);">Updated automatically when members or recruiters visit your profile.</span>
        </div>
        <div class="contact-row">
          <span class="contact-lbl">Network Reach</span>
          <strong style="font-size:1.05rem; color:var(--primary);">${escapeHtml(p.connectionsCount ?? 0)} connections · ${escapeHtml(p.followersCount ?? 0)} followers</strong>
          <span style="font-size:0.72rem; color:var(--muted);">Synced with My Network &amp; Followers.</span>
        </div>
      </div>
      <strong style="font-size:0.82rem; margin-top:0.25rem;">Recent Profile Viewers (${viewers.length})</strong>
      ${viewers.length ? viewers.map((v) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding:0.5rem 0.65rem; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border);">
          <div style="min-width:0;">
            <strong style="font-size:0.82rem;">${escapeHtml(v.name)}</strong>
            <span class="${v.id ? roleBadgeClass(v.role) : 'badge'}" style="margin-left:0.3rem;">${v.id ? roleLabelText(v) : 'Visitor'}</span>
            <div style="font-size:0.71rem; color:var(--muted);">${escapeHtml((v.viewedAt || '').replace('T', ' ').slice(0, 16))}</div>
          </div>
          ${v.id ? `<button type="button" class="btn btn-outline" style="padding:0.2rem 0.55rem; font-size:0.72rem;" onclick="closeAnalyticsModal(); viewUserProfile('${escapeHtml(v.id)}')">View</button>` : '<span style="font-size:0.71rem; color:var(--muted);">Guest view</span>'}
        </div>
      `).join('') : `<div style="font-size:0.8rem; color:var(--muted); padding:0.5rem 0;">No external profile visits logged yet. When students, staff, or recruiters open your profile, they appear here automatically.</div>`}
    `;
  } else if (activeAnalyticsTab === 'posts') {
    const ownPosts = allPosts.filter((post) => post.ownerId === p.id || (!post.ownerId && currentUser?.role === 'admin' && profileView === 'default'));
    bodyEl.innerHTML = `
      <div class="grid-3" style="gap:0.5rem;">
        <div class="contact-row"><span class="contact-lbl">Posts</span><strong>${escapeHtml(dash.postsCount ?? ownPosts.length)}</strong></div>
        <div class="contact-row"><span class="contact-lbl">Total Likes</span><strong>${escapeHtml(dash.totalLikes ?? 0)}</strong></div>
        <div class="contact-row"><span class="contact-lbl">Comments</span><strong>${escapeHtml(dash.totalComments ?? 0)}</strong></div>
      </div>
      ${ownPosts.length ? ownPosts.slice(0, 6).map((post) => `
        <div style="padding:0.55rem 0.7rem; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border);">
          <div style="display:flex; justify-content:space-between; gap:0.4rem;">
            <strong style="font-size:0.8rem;">${escapeHtml(post.category || 'Post')}</strong>
            <span style="font-size:0.72rem; color:var(--primary); font-weight:600;">${escapeHtml((Number(post.impressions) || 0) + (Number(post.likes) || 0) + (post.comments || []).length)} impressions</span>
          </div>
          <div style="font-size:0.76rem; color:var(--muted); margin-top:2px;">${escapeHtml((post.text || '').slice(0, 110))}${(post.text || '').length > 110 ? '...' : ''}</div>
          <div style="font-size:0.71rem; color:var(--muted); margin-top:3px;">${post.likes || 0} likes · ${(post.comments || []).length} comments</div>
        </div>
      `).join('') : `<div style="font-size:0.8rem; color:var(--muted);">No posts yet. Share an update or project in Home Feed to grow impressions.</div>`}
      <button type="button" class="btn btn-outline" onclick="closeAnalyticsModal(); navigateTo('feed')">Go to Home Feed →</button>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="contact-row">
        <span class="contact-lbl">Search Appearances</span>
        <strong style="font-size:1.2rem; color:var(--primary);">${escapeHtml(dash.searchAppearances ?? 0)} appearance(s)</strong>
        <span style="font-size:0.74rem; color:var(--muted);">Recorded automatically when recruiters, staff, or students search for your name, branch, or skills.</span>
      </div>
      <div class="contact-row">
        <span class="contact-lbl">Searchable Headline &amp; Skills</span>
        <div style="font-size:0.78rem;">${escapeHtml(p.headline || '')}</div>
        <div style="display:flex; flex-wrap:wrap; gap:0.3rem; margin-top:0.35rem;">
          ${(p.skills || []).slice(0, 8).map((s) => `<span class="badge green">${escapeHtml(s)}</span>`).join('') || '<span style="color:var(--muted); font-size:0.74rem;">Add skills to appear in more searches.</span>'}
        </div>
      </div>
      ${isAdminUser && profileEditable ? `<button type="button" class="btn btn-primary" onclick="closeAnalyticsModal(); openProfileSectionModal('dashboard')">Admin: Adjust Analytics</button>` : ''}
    `;
  }
}

async function likePost(id) {
  if (!requireSignedIn()) return;
  const idx = allPosts.findIndex((x) => x.id === id);
  if (idx < 0) return;
  const res = await apiFetch(`/api/posts/${encodeURIComponent(id)}/like`, { method: 'POST' });
  if (!res.ok) return;
  const updated = await res.json();
  allPosts[idx] = updated;
  if (isPostLikedByMe(updated)) likedIds.add(id);
  else likedIds.delete(id);
  saveStatePrefs();
  renderCurrentPage();
  if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
}

function toggleComments(id, inputPrefix = 'cinput-') {
  const post = allPosts.find((p) => p.id === id);
  const currentlyOpen = isCommentsOpenForPost(post);
  if (currentlyOpen) {
    openCommentPostIds.delete(id);
    collapsedCommentPostIds.add(id);
  } else {
    collapsedCommentPostIds.delete(id);
    openCommentPostIds.add(id);
  }
  renderCurrentPage();
  if (!currentlyOpen) {
    setTimeout(() => document.getElementById(`${inputPrefix}${id}`)?.focus(), 20);
  }
}

async function addComment(id, inputPrefix = 'cinput-') {
  if (!requireSignedIn()) return;
  const inp = document.getElementById(`${inputPrefix}${id}`) || document.getElementById(`cinput-${id}`) || document.getElementById(`act-cinput-${id}`);
  const text = inp ? inp.value.trim() : '';
  if (!text) return;
  const res = await apiFetch(`/api/posts/${encodeURIComponent(id)}/comment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  if (res.ok) {
    const updated = await res.json();
    const idx = allPosts.findIndex((x) => x.id === id);
    if (idx >= 0) allPosts[idx] = updated;
    openCommentPostIds.add(id);
    collapsedCommentPostIds.delete(id);
  }
  renderCurrentPage();
  if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
}

async function repostToFeed(id) {
  if (!requireSignedIn()) return;
  const orig = allPosts.find((x) => x.id === id);
  if (!orig) return;
  const res = await apiFetch('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category: orig.category,
      text: `Reposted from ${orig.author}: ${orig.text}`,
      image: orig.image || '',
      video: orig.video || null,
      document: orig.document || null,
      project: orig.project || null
    })
  });
  if (res.ok) {
    allPosts.unshift(await res.json());
    pushNotif(`Reposted ${orig.author}'s update to Home Feed.`);
  }
  renderCurrentPage();
  if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
}

function toggleSave(id) {
  if (savedIds.has(id)) savedIds.delete(id);
  else savedIds.add(id);
  saveStatePrefs();
  renderCurrentPage();
}

const postMediaCleared = { image: false, video: false, document: false, project: false };

function setPostPanelOpen(kind, forceState) {
  const panelMap = {
    image: { panel: 'postPanelImage', btn: 'btnToolImage' },
    video: { panel: 'postPanelVideo', btn: 'btnToolVideo' },
    document: { panel: 'postPanelDocument', btn: 'btnToolDoc' },
    project: { panel: 'projectFieldsWrap', btn: 'btnToolProject' },
    extras: { panel: 'postPanelExtras', btn: 'btnToolExtras' }
  };
  const cfg = panelMap[kind];
  if (!cfg) return;
  const el = document.getElementById(cfg.panel);
  const btn = document.getElementById(cfg.btn);
  if (!el) return;
  const isOpen = el.style.display !== 'none' && el.style.display !== '';
  const open = typeof forceState === 'boolean' ? forceState : !isOpen;
  el.style.display = open ? 'grid' : 'none';
  if (btn) btn.classList.toggle('active', open);
}

function togglePostPanel(kind, forceState) {
  setPostPanelOpen(kind, forceState);
}

function resetPostUploadPanels() {
  ['image', 'video', 'document', 'project', 'extras'].forEach((k) => setPostPanelOpen(k, false));
}

function onPostCategoryChange() {
  const cat = document.getElementById('postCategory').value;
  if (cat === 'Student Project') setPostPanelOpen('project', true);
}

function proofreadPostText() {
  const txtEl = document.getElementById('postText');
  const msgEl = document.getElementById('postUploadMsg');
  let val = String(txtEl.value || '').trim().replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n');
  if (!val) {
    val = 'Excited to share my latest update with the Akshaya College of Engineering & Technology (ACET) community! #ACET #CampusPlacements #CareerReady';
  } else {
    val = val.charAt(0).toUpperCase() + val.slice(1);
    if (!/[.!?]$/.test(val) && !val.includes('#')) val += '.';
    if (!val.includes('#ACET')) val += '\n\n#ACET #CampusPlacements';
  }
  txtEl.value = val;
  msgEl.style.color = 'var(--green)';
  msgEl.textContent = 'Post text formatted and polished.';
}

function setDropzoneState(prefix, defaultTitle, defaultSub, defaultBtn, file) {
  const dz = document.getElementById(prefix);
  const tEl = document.getElementById(`${prefix}Title`);
  const sEl = document.getElementById(`${prefix}Sub`);
  const bEl = document.getElementById(`${prefix}Btn`);
  if (!dz) return;
  if (file) {
    dz.classList.add('has-file');
    if (tEl) tEl.textContent = file.name;
    if (sEl) sEl.textContent = file.size >= 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB · Ready to upload` : `${(file.size / 1024).toFixed(1)} KB · Ready to upload`;
    if (bEl) bEl.textContent = 'Change File';
  } else {
    dz.classList.remove('has-file');
    if (tEl) tEl.textContent = defaultTitle;
    if (sEl) sEl.textContent = defaultSub;
    if (bEl) bEl.textContent = defaultBtn;
  }
}

function setupUploadDropzones() {
  document.querySelectorAll('.upload-dropzone').forEach((dz) => {
    if (dz.dataset.dzInit) return;
    dz.dataset.dzInit = '1';
    dz.addEventListener('dragover', (e) => {
      e.preventDefault();
      dz.classList.add('dragover');
    });
    dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('dragover');
      const inp = dz.querySelector('input[type="file"]');
      if (inp && e.dataTransfer?.files?.length) {
        const dt = new DataTransfer();
        dt.items.add(e.dataTransfer.files[0]);
        inp.files = dt.files;
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });
}

function previewUploadImage(input) {
  const wrap = document.getElementById('postImgPreviewWrap');
  const img = document.getElementById('postImgPreview');
  const file = input.files && input.files[0];
  setDropzoneState('dzPostImage', 'Drop or choose an image file', 'PNG, JPG, WEBP, GIF, SVG · up to 16 MB', 'Browse Photo', file);
  if (!file) { wrap.style.display = 'none'; img.src = ''; return; }
  postMediaCleared.image = false;
  document.getElementById('postImageSelect').value = '';
  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    wrap.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function onPresetImageSelect() {
  const val = document.getElementById('postImageSelect').value;
  const fileInp = document.getElementById('postImageFile');
  const wrap = document.getElementById('postImgPreviewWrap');
  const img = document.getElementById('postImgPreview');
  if (val) {
    postMediaCleared.image = false;
    fileInp.value = '';
    setDropzoneState('dzPostImage', 'Drop or choose an image file', 'PNG, JPG, WEBP, GIF, SVG · up to 16 MB', 'Browse Photo', null);
    img.src = val;
    wrap.style.display = 'block';
  } else if (!fileInp.files?.length) {
    wrap.style.display = 'none';
  }
}

function clearUploadedImage() {
  postMediaCleared.image = true;
  document.getElementById('postImageFile').value = '';
  document.getElementById('postImageSelect').value = '';
  document.getElementById('postImgPreviewWrap').style.display = 'none';
  document.getElementById('postImgPreview').src = '';
  setDropzoneState('dzPostImage', 'Drop or choose an image file', 'PNG, JPG, WEBP, GIF, SVG · up to 16 MB', 'Browse Photo', null);
}

function previewUploadVideo(input) {
  const wrap = document.getElementById('postVideoPreviewWrap');
  const vid = document.getElementById('postVideoPreview');
  const lbl = document.getElementById('postVideoLabel');
  const file = input.files && input.files[0];
  setDropzoneState('dzPostVideo', 'Drop or choose a video clip', 'MP4, WEBM, MOV, OGG · up to 16 MB', 'Browse Video', file);
  if (!file) { wrap.style.display = 'none'; vid.removeAttribute('src'); lbl.textContent = ''; return; }
  postMediaCleared.video = false;
  if (vid.dataset.objUrl) URL.revokeObjectURL(vid.dataset.objUrl);
  const objUrl = URL.createObjectURL(file);
  vid.dataset.objUrl = objUrl;
  vid.src = objUrl;
  wrap.style.display = 'block';
  lbl.textContent = `Selected video: ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
}

function clearUploadedVideo() {
  postMediaCleared.video = true;
  const inp = document.getElementById('postVideoFile');
  const vid = document.getElementById('postVideoPreview');
  const wrap = document.getElementById('postVideoPreviewWrap');
  const lbl = document.getElementById('postVideoLabel');
  if (vid && vid.dataset.objUrl) { URL.revokeObjectURL(vid.dataset.objUrl); delete vid.dataset.objUrl; }
  if (inp) inp.value = '';
  if (vid) vid.removeAttribute('src');
  if (wrap) wrap.style.display = 'none';
  if (lbl) lbl.textContent = '';
  setDropzoneState('dzPostVideo', 'Drop or choose a video clip', 'MP4, WEBM, MOV, OGG · up to 16 MB', 'Browse Video', null);
}

function onDocFileSelect(input) {
  const lbl = document.getElementById('postDocLabel');
  const file = input.files && input.files[0];
  if (file) postMediaCleared.document = false;
  setDropzoneState('dzPostDoc', 'Drop or choose a document / deck', 'PDF, DOCX, PPTX, XLSX, CSV, MD · up to 16 MB', 'Browse File', file);
  lbl.textContent = file ? `Selected document: ${file.name} (${(file.size / 1024).toFixed(1)} KB)` : '';
}

function clearUploadedDoc() {
  postMediaCleared.document = true;
  const inp = document.getElementById('postDocFile');
  const lbl = document.getElementById('postDocLabel');
  if (inp) inp.value = '';
  if (lbl) lbl.textContent = '';
  setDropzoneState('dzPostDoc', 'Drop or choose a document / deck', 'PDF, DOCX, PPTX, XLSX, CSV, MD · up to 16 MB', 'Browse File', null);
}

function onProjectFileSelect(input) {
  const lbl = document.getElementById('projFileLabel');
  const file = input.files && input.files[0];
  if (file) postMediaCleared.project = false;
  setDropzoneState('dzPostProject', 'Drop or attach project bundle', 'PDF, ZIP, PPTX, DOCX, code files · up to 16 MB', 'Browse File', file);
  lbl.textContent = file ? `Attached: ${file.name} (${(file.size / 1024).toFixed(1)} KB)` : '';
}

function onResumeFileSelect(input) {
  const file = input.files && input.files[0];
  setDropzoneState('dzStudentResume', 'Upload Resume / CV', 'PDF, DOC, DOCX · up to 16 MB', 'Browse Resume', file);
}

function clearUploadedProject() {
  postMediaCleared.project = true;
  ['projTitle', 'projStack', 'projRepo', 'projLive', 'postProjectFile'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const lbl = document.getElementById('projFileLabel');
  if (lbl) lbl.textContent = '';
  setDropzoneState('dzPostProject', 'Drop or attach project bundle', 'PDF, ZIP, PPTX, DOCX, code files · up to 16 MB', 'Browse File', null);
}

async function voteCustomPostPoll(postId, optionIndex) {
  if (!requireSignedIn()) return;
  try {
    const res = await apiFetch(`/api/posts/${encodeURIComponent(postId)}/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionIndex })
    });
    const updated = await res.json();
    if (!res.ok) return;
    const idx = allPosts.findIndex((p) => p.id === postId);
    if (idx >= 0) allPosts[idx] = updated;
    if (currentPage === 'feed') renderCurrentPage();
    else if (currentPage === 'profile') renderCurrentPage();
  } catch {}
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

async function uploadFileToServer(file, kind) {
  const dataBase64 = await readFileAsBase64(file);
  const res = await apiFetch('/api/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: file.name, mimeType: file.type, dataBase64, kind })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Failed to upload ${kind}`);
  return data;
}

function openPostModal(mode = '') {
  if (!requireSignedIn()) return;
  editingPostId = null;
  document.getElementById('postForm').reset();
  clearUploadedImage();
  clearUploadedVideo();
  clearUploadedDoc();
  clearUploadedProject();
  Object.keys(postMediaCleared).forEach((k) => { postMediaCleared[k] = false; });
  resetPostUploadPanels();
  document.getElementById('postUploadMsg').textContent = '';
  document.getElementById('postModalUser').textContent = studentProfile.name;
  document.getElementById('postSubmitBtn').textContent = 'Post';

  if (mode === 'project') {
    document.getElementById('postCategory').value = 'Student Project';
    setPostPanelOpen('project', true);
  } else if (mode === 'video') {
    setPostPanelOpen('video', true);
  } else if (mode === 'document') {
    setPostPanelOpen('document', true);
  } else if (mode === 'image') {
    setPostPanelOpen('image', true);
  } else if (mode === 'extras') {
    setPostPanelOpen('extras', true);
  } else if (mode && mode.startsWith('./')) {
    document.getElementById('postImageSelect').value = mode;
    setPostPanelOpen('image', true);
    onPresetImageSelect();
  }
  onPostCategoryChange();
  document.getElementById('postModal').style.display = 'grid';
}

function openEditPostModal(id) {
  if (!requireSignedIn()) return;
  const p = allPosts.find((x) => x.id === id);
  if (!p) return;
  editingPostId = id;
  document.getElementById('postForm').reset();
  clearUploadedImage();
  clearUploadedVideo();
  clearUploadedDoc();
  clearUploadedProject();
  Object.keys(postMediaCleared).forEach((k) => { postMediaCleared[k] = false; });
  resetPostUploadPanels();
  document.getElementById('postUploadMsg').textContent = '';
  document.getElementById('postModalUser').textContent = studentProfile.name;
  document.getElementById('postSubmitBtn').textContent = 'Save Changes';
  document.getElementById('postCategory').value = p.category || 'Updates';
  document.getElementById('postCelebration').value = typeof p.celebration === 'string' ? p.celebration : (p.celebration?.label || '');
  document.getElementById('postText').value = p.text || '';
  if (p.image) {
    document.getElementById('postImgPreview').src = p.image;
    document.getElementById('postImgPreviewWrap').style.display = 'block';
    setPostPanelOpen('image', true);
  }
  const editVidUrl = typeof p.video === 'string' ? p.video : (p.video?.url || '');
  if (editVidUrl) {
    document.getElementById('postVideoPreview').src = editVidUrl;
    document.getElementById('postVideoPreviewWrap').style.display = 'block';
    document.getElementById('postVideoLabel').textContent = (typeof p.video === 'object' && p.video?.name) ? `Current video: ${p.video.name}` : 'Current attached video ready';
    setPostPanelOpen('video', true);
  }
  if (p.document && p.document.url) {
    document.getElementById('postDocLabel').textContent = `Current document: ${p.document.name || 'Attached file'}`;
    setPostPanelOpen('document', true);
  }
  onPostCategoryChange();
  if (p.project && p.project.title) {
    setPostPanelOpen('project', true);
    document.getElementById('projTitle').value = p.project.title || '';
    document.getElementById('projStack').value = (p.project.techStack || []).join(', ');
    document.getElementById('projRepo').value = p.project.repoUrl || '';
    document.getElementById('projLive').value = p.project.liveUrl || '';
    document.getElementById('projFileLabel').textContent = p.project.fileName ? `Current file: ${p.project.fileName}` : '';
  }
  if (p.poll && p.poll.question) {
    setPostPanelOpen('extras', true);
    document.getElementById('postPollQuestion').value = p.poll.question || '';
    document.getElementById('postPollOptions').value = (p.poll.options || []).map((o) => o.label).join(', ');
  }
  document.getElementById('postModal').style.display = 'grid';
}
function closePostModal() { editingPostId = null; document.getElementById('postModal').style.display = 'none'; }

async function submitPost(e) {
  e.preventDefault();
  const msgEl = document.getElementById('postUploadMsg');
  const btn = document.getElementById('postSubmitBtn');
  btn.disabled = true;
  msgEl.style.color = 'var(--primary)';
  msgEl.textContent = '';

  try {
    const existingPost = editingPostId ? allPosts.find((x) => x.id === editingPostId) : null;
    let imageUrl = document.getElementById('postImageSelect').value || (!postMediaCleared.image && existingPost ? existingPost.image : '');
    const imgFile = document.getElementById('postImageFile').files?.[0];
    if (imgFile) {
      msgEl.textContent = 'Uploading image...';
      const upImg = await uploadFileToServer(imgFile, 'image');
      imageUrl = upImg.url;
    }

    let videoObj = !postMediaCleared.video && existingPost ? (existingPost.video || null) : null;
    const vidFile = document.getElementById('postVideoFile')?.files?.[0];
    if (vidFile) {
      msgEl.textContent = 'Uploading video...';
      const upVid = await uploadFileToServer(vidFile, 'video');
      videoObj = { url: upVid.url, name: upVid.filename, size: upVid.size };
    }

    let docObj = !postMediaCleared.document && existingPost ? (existingPost.document || null) : null;
    const docFile = document.getElementById('postDocFile')?.files?.[0];
    if (docFile) {
      msgEl.textContent = 'Uploading document...';
      const upDoc = await uploadFileToServer(docFile, 'document');
      docObj = { url: upDoc.url, name: upDoc.filename, size: upDoc.size };
    }

    const cat = document.getElementById('postCategory').value;
    const projPanelVisible = document.getElementById('projectFieldsWrap')?.style.display !== 'none';
    const title = document.getElementById('projTitle').value.trim();
    const projFile = document.getElementById('postProjectFile').files?.[0];
    let project = null;
    if (!postMediaCleared.project && (cat === 'Student Project' || projPanelVisible || title || projFile)) {
      let fileUrl = existingPost?.project?.fileUrl || '';
      let fileName = existingPost?.project?.fileName || '';
      let fileSize = existingPost?.project?.fileSize || 0;
      if (cat === 'Student Project' && !title && !projFile && !fileUrl) {
        throw new Error('Please enter a Project Title or attach a project file.');
      }
      if (title || projFile || fileUrl) {
        if (projFile) {
          msgEl.textContent = 'Uploading project bundle...';
          const upProj = await uploadFileToServer(projFile, 'project');
          fileUrl = upProj.url;
          fileName = upProj.filename;
          fileSize = upProj.size;
        }
        project = {
          title: title || (projFile ? projFile.name : 'Student Project'),
          techStack: document.getElementById('projStack').value.trim(),
          repoUrl: document.getElementById('projRepo').value.trim(),
          liveUrl: document.getElementById('projLive').value.trim(),
          fileUrl,
          fileName,
          fileSize
        };
      }
    }

    const pollQ = document.getElementById('postPollQuestion')?.value.trim() || '';
    const pollOptsRaw = document.getElementById('postPollOptions')?.value.trim() || '';
    let poll = null;
    if (pollQ) {
      const opts = pollOptsRaw.split(',').map((s) => s.trim()).filter(Boolean);
      if (opts.length < 2) throw new Error('Please enter at least 2 comma-separated poll options.');
      poll = { question: pollQ, options: opts };
    }

    const celVal = document.getElementById('postCelebration')?.value.trim() || '';
    const celebration = celVal ? { label: celVal } : null;
    const scheduleLabel = document.getElementById('postScheduleLabel')?.value.trim() || '';

    msgEl.textContent = editingPostId ? 'Saving changes...' : 'Publishing...';
    const payload = {
      category: cat,
      text: document.getElementById('postText').value.trim(),
      image: imageUrl,
      video: videoObj,
      document: docObj,
      celebration,
      poll,
      scheduleLabel,
      project
    };
    const url = editingPostId ? `/api/posts/${editingPostId}` : '/api/posts';
    const method = editingPostId ? 'PUT' : 'POST';
    const res = await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to publish post.');

    if (editingPostId) {
      const idx = allPosts.findIndex((x) => x.id === editingPostId);
      if (idx >= 0) allPosts[idx] = data;
    } else {
      allPosts.unshift(data);
    }
    if (project) feedFilter = 'all';
    e.target.reset();
    clearUploadedImage();
    clearUploadedVideo();
    clearUploadedDoc();
    clearUploadedProject();
    const wasOnProfile = currentPage === 'profile';
    closePostModal();
    if (wasOnProfile) {
      profileActivityTab = project ? 'projects' : 'posts';
      if (currentUser) await loadProfileData(profileView || 'default', viewedUserId);
      else renderCurrentPage();
      setTimeout(() => document.getElementById('profileActivitySection')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    } else {
      if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
      navigateTo('feed');
    }
  } catch (err) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = err.message || 'Upload failed.';
  } finally {
    btn.disabled = false;
  }
}

function openModalById(id) {
  if (!requireSignedIn()) return;
  const d = allDrives.find((x) => x.id === id);
  if (!d) return;
  document.getElementById('applyDriveId').value = d.id;
  document.getElementById('modalTitle').textContent = `Easy Apply · ${d.company}`;
  document.getElementById('modalSub').textContent = `${d.role} (${d.package})`;
  document.getElementById('studentName').value = studentProfile.name;
  document.getElementById('studentEmail').value = studentProfile.email;
  document.getElementById('studentPhone').value = studentProfile.phone || profileData?.phone || '';
  document.getElementById('studentBranch').value = studentProfile.branch || 'CSE';
  document.getElementById('studentCgpa').value = studentProfile.cgpa || 8.0;
  document.getElementById('studentLinkedin').value = studentProfile.linkedinUrl || '';
  const rf = document.getElementById('studentResumeFile');
  if (rf) rf.value = '';
  setDropzoneState('dzStudentResume', 'Upload Resume / CV', 'PDF, DOC, DOCX · up to 16 MB', 'Browse Resume', null);
  const rsHint = document.getElementById('studentResumeSaved');
  if (rsHint) {
    const savedUrl = studentProfile.resumeUrl || profileData?.resumeUrl || '';
    const savedName = studentProfile.resumeName || profileData?.resumeName || 'Saved Resume';
    rsHint.innerHTML = savedUrl
      ? `Saved resume ready: <a href="${escapeHtml(savedUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600;">${escapeHtml(savedName)} ↗</a> (upload a new file to replace)`
      : 'Optional: upload your latest resume PDF/DOCX to attach with this application.';
  }
  document.getElementById('applyMsg').textContent = '';
  document.getElementById('applyModal').style.display = 'grid';
}
function closeModal() { document.getElementById('applyModal').style.display = 'none'; }

async function submitApplication(e) {
  e.preventDefault();
  const msgEl = document.getElementById('applyMsg');
  const driveId = document.getElementById('applyDriveId').value;
  let resumeUrl = studentProfile.resumeUrl || profileData?.resumeUrl || '';
  let resumeName = studentProfile.resumeName || profileData?.resumeName || '';
  const resFile = document.getElementById('studentResumeFile')?.files?.[0];
  try {
    if (resFile) {
      msgEl.style.color = 'var(--primary)';
      msgEl.textContent = 'Uploading resume...';
      const upRes = await uploadFileToServer(resFile, 'resume');
      resumeUrl = upRes.url;
      resumeName = upRes.filename || resFile.name;
    }
    const payload = {
      driveId,
      name: document.getElementById('studentName').value.trim(),
      email: document.getElementById('studentEmail').value.trim(),
      phone: document.getElementById('studentPhone').value.trim(),
      branch: document.getElementById('studentBranch').value.trim(),
      cgpa: document.getElementById('studentCgpa').value,
      linkedinUrl: document.getElementById('studentLinkedin').value.trim(),
      resumeUrl,
      resumeName
    };
    const res = await apiFetch('/api/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    msgEl.style.color = res.ok ? 'var(--green)' : 'var(--red)';
    msgEl.textContent = data.message || data.error;
    if (res.ok && data.application) {
      if (payload.phone && !studentProfile.phone) studentProfile.phone = payload.phone;
      if (resumeUrl) {
        studentProfile.resumeUrl = resumeUrl;
        studentProfile.resumeName = resumeName;
      }
      allApplications.push(data.application);
      appliedDriveIds.add(driveId);
      pushNotif(`Applied to ${data.application.company} successfully.`);
      renderCurrentPage();
      setTimeout(closeModal, 750);
    }
  } catch (err) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = err.message || 'Unable to submit application.';
  }
}

async function deleteApplication(appId) {
  const res = await apiFetch(`/api/applications/${encodeURIComponent(appId)}`, { method: 'DELETE' });
  if (res.ok) {
    const removed = allApplications.find((a) => a.id === appId);
    allApplications = allApplications.filter((a) => a.id !== appId);
    if (removed && !allApplications.some((a) => a.driveId === removed.driveId)) {
      appliedDriveIds.delete(removed.driveId);
    }
    adminStatusMsg = 'Application removed.';
    renderCurrentPage();
  }
}

let driveLogoCleared = false;

function previewDriveLogo(input) {
  const wrap = document.getElementById('newDriveLogoPreviewWrap');
  const img = document.getElementById('newDriveLogoPreview');
  const file = input.files && input.files[0];
  setDropzoneState('dzDriveLogo', 'Drop or choose a company logo / image', 'PNG, JPG, WEBP, SVG · up to 16 MB', 'Browse Image', file);
  if (!file) { if (wrap) wrap.style.display = 'none'; if (img) img.src = ''; return; }
  driveLogoCleared = false;
  const reader = new FileReader();
  reader.onload = () => {
    if (img) img.src = reader.result;
    if (wrap) wrap.style.display = 'flex';
  };
  reader.readAsDataURL(file);
}

function clearDriveLogo() {
  driveLogoCleared = true;
  const inp = document.getElementById('newDriveLogoFile');
  const wrap = document.getElementById('newDriveLogoPreviewWrap');
  const img = document.getElementById('newDriveLogoPreview');
  if (inp) inp.value = '';
  if (img) img.src = '';
  if (wrap) wrap.style.display = 'none';
  setDropzoneState('dzDriveLogo', 'Drop or choose a company logo / image', 'PNG, JPG, WEBP, SVG · up to 16 MB', 'Browse Image', null);
}

function openNewDriveModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    alert('Only Placement Officer (Admin) can post jobs or upload company logos.');
    return;
  }
  editingDriveId = null;
  document.getElementById('newDriveModalTitle').textContent = 'Post a Campus Job / Placement Drive';
  document.getElementById('newDriveSubmitBtn').textContent = 'Publish Job';
  document.getElementById('newDriveMsg').textContent = '';
  document.getElementById('newCompany').value = '';
  document.getElementById('newRole').value = '';
  document.getElementById('newPackage').value = '';
  document.getElementById('newMinCgpa').value = '';
  document.getElementById('newDate').value = '';
  document.getElementById('newLocation').value = '';
  document.getElementById('newBranches').value = '';
  document.getElementById('newRounds').value = '';
  clearDriveLogo();
  driveLogoCleared = false;
  document.getElementById('newDriveModal').style.display = 'grid';
}

function openEditDriveModal(id) {
  if (!currentUser || currentUser.role !== 'admin') {
    alert('Only Placement Officer (Admin) can edit placement drives or company logos.');
    return;
  }
  const d = allDrives.find((x) => x.id === id);
  if (!d) return;
  editingDriveId = id;
  document.getElementById('newDriveModalTitle').textContent = `Edit Drive · ${d.company}`;
  document.getElementById('newDriveSubmitBtn').textContent = 'Save Changes';
  document.getElementById('newDriveMsg').textContent = '';
  document.getElementById('newCompany').value = d.company || '';
  document.getElementById('newRole').value = d.role || '';
  document.getElementById('newPackage').value = d.package || '';
  document.getElementById('newMinCgpa').value = d.minCgpa ?? 6.0;
  document.getElementById('newDate').value = d.date || '';
  document.getElementById('newLocation').value = d.location || '';
  document.getElementById('newBranches').value = (d.branches || []).join(', ');
  document.getElementById('newRounds').value = d.rounds || '';
  clearDriveLogo();
  driveLogoCleared = false;
  if (d.logoUrl) {
    document.getElementById('newDriveLogoPreview').src = d.logoUrl;
    document.getElementById('newDriveLogoPreviewWrap').style.display = 'flex';
  }
  document.getElementById('newDriveModal').style.display = 'grid';
}
function closeNewDriveModal() { editingDriveId = null; document.getElementById('newDriveModal').style.display = 'none'; }

function renderUsersDirectoryItems() {
  const listEl = document.getElementById('usersDirectoryList');
  if (!listEl) return;
  const rows = cachedModalUsers.filter((u) => modalUserFilter === 'all' || u.role === modalUserFilter);
  listEl.innerHTML = rows.length ? rows.map((u) => {
    const info = u.role === 'staff'
      ? `${u.branch}${u.designation ? ` · ${u.designation}` : ''}`
      : u.role === 'admin'
        ? 'Placement Cell'
        : `${u.branch} · ${u.cgpa} CGPA`;
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding:0.42rem 0.6rem; border-radius:6px; background:var(--surface-alt); border:1px solid var(--border); font-size:0.77rem;">
        <div style="min-width:0;">
          <strong>${escapeHtml(u.name)}</strong> · <span style="color:var(--muted);">${escapeHtml(u.email)}</span>
        </div>
        <span class="${roleBadgeClass(u.role)}">${roleLabelText(u)} · ${escapeHtml(info)}</span>
      </div>
    `;
  }).join('') : `<div style="font-size:0.77rem; color:var(--muted); padding:0.4rem 0;">No ${modalUserFilter} users yet.</div>`;
}

function setModalUserFilter(filter, btn) {
  modalUserFilter = filter;
  document.querySelectorAll('#userModal [data-mu]').forEach((b) => b.classList.toggle('active', b === btn));
  renderUsersDirectoryItems();
}

async function loadUsersDirectory() {
  try {
    const res = await apiFetch('/api/users');
    if (!res.ok) return;
    cachedModalUsers = await res.json();
    renderUsersDirectoryItems();
  } catch {}
}

function onUserRoleChange() {
  const role = document.getElementById('usrRole')?.value || 'student';
  const isStaff = role === 'staff';
  const isAdmin = role === 'admin';
  const cgpaWrap = document.getElementById('usrCgpaWrap');
  const desigWrap = document.getElementById('usrDesigWrap');
  const extraWrap = document.getElementById('usrStaffExtraWrap');
  const brLabel = document.getElementById('usrBranchLabel');
  const subBtn = document.getElementById('usrSubmitBtn');
  if (cgpaWrap) cgpaWrap.style.display = (isStaff || isAdmin) ? 'none' : 'block';
  if (desigWrap) desigWrap.style.display = (isStaff || isAdmin) ? 'block' : 'none';
  if (extraWrap) extraWrap.style.display = (isStaff || isAdmin) ? 'grid' : 'none';
  if (brLabel) brLabel.textContent = (isStaff || isAdmin) ? 'Department' : 'Branch';
  if (subBtn) subBtn.textContent = isStaff ? 'Create Staff Account' : isAdmin ? 'Create Admin Account' : 'Create Student Account';
}

function openUserModal(defaultRole = 'student') {
  document.getElementById('usrMsg').textContent = '';
  const roleSel = document.getElementById('usrRole');
  if (roleSel && ['student', 'staff', 'admin'].includes(defaultRole)) roleSel.value = defaultRole;
  onUserRoleChange();
  document.getElementById('userModal').style.display = 'grid';
  loadUsersDirectory();
}
function closeUserModal() { document.getElementById('userModal').style.display = 'none'; }

async function submitNewUser(e) {
  e.preventDefault();
  const msgEl = document.getElementById('usrMsg');
  const role = document.getElementById('usrRole').value;
  const payload = {
    name: document.getElementById('usrName').value.trim(),
    email: document.getElementById('usrEmail').value.trim(),
    role,
    branch: document.getElementById('usrBranch').value,
    cgpa: (role === 'staff' || role === 'admin') ? 0 : Number(document.getElementById('usrCgpa').value),
    designation: document.getElementById('usrDesignation')?.value.trim() || '',
    employeeId: document.getElementById('usrEmployeeId')?.value.trim() || '',
    linkedinUrl: cleanLinkedinUrl(document.getElementById('usrLinkedinUrl')?.value || ''),
    password: document.getElementById('usrPassword').value
  };
  const res = await apiFetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = data.error || 'Unable to create user.';
    return;
  }
  msgEl.style.color = 'var(--green)';
  msgEl.textContent = `${roleLabelText(data.user)} account created for ${data.user.name}!`;
  networkUsers.push({ ...data.user, appliedCount: 0, connected: false });
  e.target.reset();
  document.getElementById('usrRole').value = role;
  onUserRoleChange();
  loadUsersDirectory();
  if (currentUser?.role === 'admin') loadAdminData();
}

async function loadAdminData() {
  if (!currentUser || currentUser.role !== 'admin') return;
  try {
    const [uRes, iRes, aRes, dRes, pRes, delRes, agRes] = await Promise.all([
      apiFetch('/api/users'),
      apiFetch('/api/inquiries'),
      apiFetch('/api/applications'),
      fetch('/api/drives'),
      fetch('/api/posts'),
      apiFetch('/api/posts/deleted'),
      fetch('/api/agents')
    ]);
    if (uRes.ok) adminUsers = await uRes.json();
    if (iRes.ok) adminInquiries = await iRes.json();
    if (aRes.ok) {
      allApplications = await aRes.json();
      appliedDriveIds = new Set(allApplications.map((a) => a.driveId));
    }
    if (dRes.ok) allDrives = await dRes.json();
    if (pRes.ok) allPosts = await pRes.json();
    if (delRes.ok) deletedPosts = await delRes.json();
    if (agRes.ok) allAgents = await agRes.json();
    buildNotifications();
    renderCurrentPage();
  } catch {}
}

async function updateApplicationStatus(appId, status) {
  const res = await apiFetch(`/api/applications/${appId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (res.ok) {
    const updated = await res.json();
    const idx = allApplications.findIndex((a) => a.id === appId);
    if (idx >= 0) allApplications[idx] = updated;
    adminStatusMsg = `Updated ${updated.name}'s ${updated.company} status to ${updated.status}.`;
    renderCurrentPage();
  }
}

async function deleteDriveAdmin(id) {
  const res = await apiFetch(`/api/drives/${id}`, { method: 'DELETE' });
  if (res.ok) {
    allDrives = allDrives.filter((d) => d.id !== id);
    savedIds.delete(id);
    appliedDriveIds.delete(id);
    saveStatePrefs();
    if (selectedJobId === id) selectedJobId = allDrives[0]?.id || null;
    buildNotifications();
    adminStatusMsg = 'Placement drive removed.';
    renderCurrentPage();
  }
}

async function deleteUserAdmin(id) {
  const res = await apiFetch(`/api/users/${id}`, { method: 'DELETE' });
  if (res.ok) {
    adminUsers = adminUsers.filter((u) => u.id !== id);
    networkUsers = networkUsers.filter((u) => u.id !== id);
    connectedIds.delete(id);
    followingIds.delete(id);
    incomingRequestIds.delete(id);
    sentRequestIds.delete(id);
    incomingRequests = incomingRequests.filter((u) => u.id !== id);
    sentRequests = sentRequests.filter((u) => u.id !== id);
    updateNetworkInvBadge();
    buildNotifications();
    adminStatusMsg = 'User account removed.';
    renderCurrentPage();
    if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
  }
}

function openResetPasswordModal(userId) {
  if (!currentUser || currentUser.role !== 'admin') return;
  const target = adminUsers.find((u) => u.id === userId) || networkUsers.find((u) => u.id === userId);
  if (!target) return;
  document.getElementById('resetPwUserId').value = target.id;
  document.getElementById('resetPwSub').textContent = `${target.name} (${target.email}) · ${roleLabelText(target)}`;
  document.getElementById('resetPwForm').reset();
  document.getElementById('resetPwUserId').value = target.id;
  document.getElementById('resetPwNew').type = 'password';
  document.getElementById('resetPwConfirm').type = 'password';
  document.getElementById('resetPwMsg').textContent = '';
  document.getElementById('resetPasswordModal').style.display = 'grid';
}

function closeResetPasswordModal() {
  const m = document.getElementById('resetPasswordModal');
  if (m) m.style.display = 'none';
}

function toggleResetPwVisibility(btn) {
  const inp1 = document.getElementById('resetPwNew');
  const inp2 = document.getElementById('resetPwConfirm');
  const show = inp1.type === 'password';
  inp1.type = show ? 'text' : 'password';
  inp2.type = show ? 'text' : 'password';
  if (btn) btn.textContent = show ? 'Hide' : 'Show';
}

function generateTempPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$';
  let pw = 'Acet#26';
  const arr = new Uint32Array(5);
  crypto.getRandomValues(arr);
  for (let i = 0; i < arr.length; i++) pw += chars[arr[i] % chars.length];
  const inp1 = document.getElementById('resetPwNew');
  const inp2 = document.getElementById('resetPwConfirm');
  inp1.type = 'text';
  inp2.type = 'text';
  inp1.value = pw;
  inp2.value = pw;
}

async function submitResetPassword(e) {
  e.preventDefault();
  if (!currentUser || currentUser.role !== 'admin') return;
  const uid = document.getElementById('resetPwUserId').value;
  const newPassword = document.getElementById('resetPwNew').value;
  const confirmPassword = document.getElementById('resetPwConfirm').value;
  const msgEl = document.getElementById('resetPwMsg');
  const btn = document.getElementById('resetPwSubmitBtn');
  if (newPassword !== confirmPassword) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = 'Passwords do not match.';
    return;
  }
  if (newPassword.length < 8) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = 'Password must be at least 8 characters.';
    return;
  }
  btn.disabled = true;
  msgEl.style.color = 'var(--primary)';
  msgEl.textContent = 'Resetting password...';
  try {
    const res = await apiFetch(`/api/users/${encodeURIComponent(uid)}/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newPassword })
    });
    const data = await res.json();
    if (!res.ok) {
      msgEl.style.color = 'var(--red)';
      msgEl.textContent = data.error || 'Could not reset password.';
      return;
    }
    if (data.token && uid === currentUser.id) {
      sessionStorage.setItem('acet_token', data.token);
    }
    msgEl.style.color = 'var(--green)';
    msgEl.textContent = data.message || 'Password reset successfully!';
    adminStatusMsg = data.message || 'User password reset successfully.';
    renderCurrentPage();
    setTimeout(closeResetPasswordModal, 900);
  } catch (err) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = err.message || 'Failed to reset password.';
  } finally {
    btn.disabled = false;
  }
}

function renderUndoDeleteBannerHtml() {
  if (!lastRemovedPost) return '';
  return `
    <div class="card card-pad" style="border-left:4px solid var(--primary); margin-bottom:0.85rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
      <div style="font-size:0.83rem;">
        <strong>Post moved to Trash.</strong>
        <span style="color:var(--muted); margin-left:0.3rem;">“${escapeHtml((lastRemovedPost.text || '').slice(0, 80))}${(lastRemovedPost.text || '').length > 80 ? '...' : ''}”</span>
      </div>
      <div style="display:flex; gap:0.4rem; align-items:center;">
        <button type="button" class="btn btn-primary btn-compact" onclick="restorePost('${escapeHtml(lastRemovedPost.id)}')">Recover Post</button>
        <button type="button" class="btn btn-ghost btn-compact" onclick="lastRemovedPost=null; renderCurrentPage()">Dismiss</button>
      </div>
    </div>
  `;
}

async function fetchDeletedPosts() {
  if (!currentUser) {
    deletedPosts = [];
    return;
  }
  try {
    const res = await apiFetch('/api/posts/deleted');
    if (res.ok) deletedPosts = await res.json();
  } catch {}
}

async function restorePost(id) {
  if (!requireSignedIn()) return;
  const res = await apiFetch(`/api/posts/${encodeURIComponent(id)}/restore`, { method: 'POST' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    alert(err.error || 'Could not recover post.');
    return;
  }
  const data = await res.json();
  deletedPosts = deletedPosts.filter((p) => p.id !== id);
  if (lastRemovedPost && lastRemovedPost.id === id) lastRemovedPost = null;
  if (data.restored) {
    allPosts = [data.restored, ...allPosts.filter((p) => p.id !== data.restored.id)];
  }
  if (currentPage === 'admin') {
    adminStatusMsg = 'Post recovered back to Home Feed.';
    renderCurrentPage();
  } else if (currentPage === 'profile') {
    if (profileActivityTab === 'trash' && deletedPosts.length === 0) profileActivityTab = 'posts';
    await loadProfileData(profileView, viewedUserId);
  } else {
    renderCurrentPage();
    if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
  }
}

async function deletePost(id, permanent = false) {
  if (!requireSignedIn()) return;
  if (permanent && !confirm('Permanently delete this post from Trash? This cannot be undone.')) return;
  const suffix = permanent ? '?permanent=1' : '';
  const res = await apiFetch(`/api/posts/${encodeURIComponent(id)}${suffix}`, { method: 'DELETE' });
  if (!res.ok && res.status !== 404) {
    const err = await res.json().catch(() => ({}));
    alert(err.error || 'Could not remove post.');
    return;
  }
  const data = await res.json().catch(() => ({}));
  if (permanent) {
    deletedPosts = deletedPosts.filter((p) => p.id !== id);
    if (lastRemovedPost && lastRemovedPost.id === id) lastRemovedPost = null;
  } else {
    const removedObj = data.deletedPost || allPosts.find((p) => p.id === id) || { id, author: currentUser.name, text: '' };
    deletedPosts = [removedObj, ...deletedPosts.filter((p) => p.id !== id)];
    lastRemovedPost = removedObj;
    allPosts = allPosts.filter((p) => p.id !== id);
    savedIds.delete(id);
    likedIds.delete(id);
    saveStatePrefs();
  }
  if (currentPage === 'admin') {
    adminStatusMsg = permanent ? 'Post permanently deleted.' : 'Post moved to Trash. Click Recover Post to restore it.';
    renderCurrentPage();
  } else if (currentPage === 'profile') {
    await loadProfileData(profileView, viewedUserId);
  } else {
    renderCurrentPage();
    if (currentUser) loadProfileData(profileView || 'default', viewedUserId);
  }
}

async function deletePostAdmin(id) {
  await deletePost(id);
}

async function submitNewDrive(e) {
  e.preventDefault();
  if (!currentUser || currentUser.role !== 'admin') return;
  const msgEl = document.getElementById('newDriveMsg');
  const existingDrive = editingDriveId ? allDrives.find((x) => x.id === editingDriveId) : null;
  let logoUrl = !driveLogoCleared && existingDrive ? (existingDrive.logoUrl || '') : '';
  const logoFile = document.getElementById('newDriveLogoFile')?.files?.[0];
  try {
    if (logoFile) {
      msgEl.style.color = 'var(--primary)';
      msgEl.textContent = 'Uploading company logo...';
      const up = await uploadFileToServer(logoFile, 'drive_logo');
      logoUrl = up.url;
    }
  } catch (err) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = err.message || 'Logo upload failed.';
    return;
  }
  const payload = {
    company: document.getElementById('newCompany').value.trim(),
    role: document.getElementById('newRole').value.trim(),
    package: document.getElementById('newPackage').value.trim() || 'TBD',
    minCgpa: Number(document.getElementById('newMinCgpa').value) || 6.0,
    date: document.getElementById('newDate').value,
    location: document.getElementById('newLocation').value.trim() || 'Coimbatore',
    branches: document.getElementById('newBranches').value.trim() || 'CSE, AI&DS, ECE',
    rounds: document.getElementById('newRounds').value.trim() || 'Coding -> Tech -> HR',
    logoUrl
  };
  const url = editingDriveId ? `/api/drives/${editingDriveId}` : '/api/drives';
  const method = editingDriveId ? 'PUT' : 'POST';
  const res = await apiFetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = await res.json();
  if (!res.ok) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = data.error || 'Failed to save drive.';
    return;
  }
  msgEl.style.color = 'var(--green)';
  if (editingDriveId) {
    const idx = allDrives.findIndex((x) => x.id === editingDriveId);
    if (idx >= 0) allDrives[idx] = data;
    adminStatusMsg = `Updated drive: ${data.company}`;
  } else {
    allDrives.unshift(data);
    pushNotif(`New job posted: ${data.company} (${data.package})`);
  }
  document.getElementById('newDriveMsg').textContent = `Saved ${data.company}!`;
  renderCurrentPage();
  setTimeout(closeNewDriveModal, 600);
}

function openLightbox(src, cap) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCap').textContent = cap || '';
  document.getElementById('lightboxModal').style.display = 'grid';
}
function closeLightbox() { document.getElementById('lightboxModal').style.display = 'none'; }

async function submitInquiry(e) {
  e.preventDefault();
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('inqName').value.trim(),
      phone: document.getElementById('inqPhone').value.trim(),
      email: document.getElementById('inqEmail').value.trim(),
      subject: document.getElementById('inqSubject').value.trim()
    })
  });
  const data = await res.json();
  document.getElementById('inqMsg').textContent = data.message || data.error;
  if (res.ok) e.target.reset();
}

async function boot() {
  mountTopIcons();
  setupUploadDropzones();
  try { localStorage.removeItem('acet_connected'); } catch {}
  try {
    const meRes = await fetch('/api/auth/me', { headers: authHeaders() });
    if (meRes.ok) {
      const meData = await meRes.json();
      currentUser = meData.user;
      studentProfile = {
        ...studentProfile,
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone || '',
        resumeUrl: currentUser.resumeUrl || '',
        resumeName: currentUser.resumeName || '',
        role: currentUser.role,
        designation: currentUser.designation || '',
        headline: currentUser.headline,
        branch: currentUser.branch,
        cgpa: currentUser.cgpa,
        avatarUrl: currentUser.avatarUrl || '',
        bannerUrl: currentUser.bannerUrl || './images/institute.jpg',
        linkedinUrl: currentUser.linkedinUrl || studentProfile.linkedinUrl || ''
      };
      const signInBtn = document.getElementById('signInTopBtn');
      if (signInBtn) signInBtn.style.display = 'none';
      const signOutBtn = document.getElementById('signOutTopBtn');
      if (signOutBtn) signOutBtn.style.display = 'inline-flex';
      if (currentUser.role === 'admin') {
        document.getElementById('postJobTopBtn').style.display = 'inline-flex';
        document.getElementById('addUserTopBtn').style.display = 'inline-flex';
        const navAdmin = document.getElementById('navAdminTab');
        if (navAdmin) navAdmin.style.display = 'flex';
      }
    }
  } catch {}

  const [dr, pr, ar, nr] = await Promise.all([
    fetch('/api/drives'),
    fetch('/api/posts'),
    fetch('/api/agents'),
    fetch('/api/network', { headers: authHeaders() })
  ]);
  allDrives = dr.ok ? await dr.json() : [];
  allPosts = pr.ok ? await pr.json() : [];
  allAgents = ar.ok ? await ar.json() : [];
  if (nr.ok) {
    const netData = await nr.json();
    syncNetworkStateFromPayload(netData);
  }

  if (currentUser) {
    try {
      const ap = await fetch('/api/applications', { headers: authHeaders() });
      allApplications = ap.ok ? await ap.json() : [];
      allApplications.forEach((a) => appliedDriveIds.add(a.driveId));
    } catch {}
    await fetchDeletedPosts();
    if (currentUser.role === 'admin') {
      await loadAdminData();
    }
  }

  buildNotifications();
  if (currentUser) {
    window.addEventListener('focus', verifyActiveSession);
    setInterval(verifyActiveSession, 15000);
  }
  const rawHash = location.hash || '#/feed';
  if (!['#/profile', '#/mentor'].includes(rawHash) && !rawHash.startsWith('#/user/')) {
    loadProfileData(currentUser ? 'default' : 'mentor');
  }
  handleRouteHash(rawHash);
}

async function loadProfileData(view = 'default', userId = '') {
  const reqSeq = ++profileLoadSeq;
  profileView = view;
  viewedUserId = (view === 'user' || view === 'user-mentor') ? userId : '';
  try {
    let q = '';
    if (view === 'user' && userId) q = `?userId=${encodeURIComponent(userId)}`;
    else if (view === 'user-mentor' && userId) q = `?userId=${encodeURIComponent(userId)}&view=mentor`;
    else if (view === 'mentor') q = '?view=mentor';
    const res = await fetch(`/api/profile${q}`, { headers: authHeaders() });
    if (reqSeq !== profileLoadSeq) return;
    if (res.ok) {
      const data = await res.json();
      profileData = data.profile;
      if (data.mentorName) currentMentorName = data.mentorName;
      if (data.mentorLinkedinUrl !== undefined) currentMentorLinkedin = cleanLinkedinUrl(data.mentorLinkedinUrl);
      if (data.mentorSummary) currentMentorSummary = data.mentorSummary;
      if (!data.isOtherUser && view === 'default') {
        studentProfile.connectionsCount = data.profile?.connectionsCount ?? 0;
        studentProfile.followersCount = data.profile?.followersCount ?? 0;
      }
      profileEditable = Boolean(data.editable);
      profileIsOther = Boolean(data.isOtherUser);
      if (currentUser && !profileIsOther) await fetchDeletedPosts();
      if (currentPage === 'profile') renderCurrentPage();
    } else if (res.status === 404) {
      profileData = { _notFound: true };
      profileEditable = false;
      if (currentPage === 'profile') renderCurrentPage();
    }
  } catch {}
}

function viewUserProfile(userId) {
  if (!userId) return;
  if (currentUser && userId === currentUser.id) {
    openMyProfile();
    return;
  }
  const changed = !profileData || profileView !== 'user' || viewedUserId !== userId;
  profileView = 'user';
  viewedUserId = userId;
  profileIsOther = true;
  if (changed) profileData = null;
  navigateTo('profile');
  if (!changed) loadProfileData('user', userId);
}

function viewUserMentor(userId) {
  if (!userId) return;
  if (currentUser && userId === currentUser.id) {
    switchProfileView('mentor', true);
    return;
  }
  const changed = !profileData || profileView !== 'user-mentor' || viewedUserId !== userId;
  profileView = 'user-mentor';
  viewedUserId = userId;
  profileIsOther = true;
  if (changed) profileData = null;
  navigateTo('profile');
  if (!changed) loadProfileData('user-mentor', userId);
}

function switchProfileView(view, forceOwn = false) {
  if (view === 'default') {
    openMyProfile();
    return;
  }
  if (!forceOwn && (profileView === 'user' || profileView === 'user-mentor') && viewedUserId) {
    viewUserMentor(viewedUserId);
    return;
  }
  const targetView = view === 'mentor' ? 'mentor' : (currentUser ? 'default' : 'mentor');
  const changed = !profileData || profileIsOther || profileView !== targetView;
  profileView = targetView;
  viewedUserId = '';
  profileIsOther = false;
  if (changed) profileData = null;
  navigateTo('profile');
  if (!changed) loadProfileData(targetView);
}

function openContactInfoModal() {
  const p = profileData;
  if (!p) return;
  const cleanLi = cleanLinkedinUrl(p.linkedinUrl);
  const mapsHref = p.location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location)}` : '';
  document.getElementById('contactModalName').textContent = `${p.name} — Contact Info`;
  document.getElementById('contactModalBody').innerHTML = `
    <div class="contact-row">
      <span class="contact-lbl">Profile URL</span>
      <span class="contact-val">${escapeHtml(p.publicUrl)}</span>
    </div>
    ${cleanLi ? `
      <div class="contact-row">
        <span class="contact-lbl">LinkedIn Profile</span>
        <a href="${escapeHtml(cleanLi)}" target="_blank" rel="noopener noreferrer" class="meta-link contact-val">${escapeHtml(cleanLi)} ↗</a>
      </div>
    ` : ''}
    ${(p.contactEmail || p.email) ? `
      <div class="contact-row">
        <span class="contact-lbl">Email</span>
        <a href="mailto:${escapeHtml(p.contactEmail || p.email)}" class="meta-link contact-val">${escapeHtml(p.contactEmail || p.email)}</a>
      </div>
    ` : ''}
    <div class="contact-row">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="contact-lbl">Contact Number</span>
        ${profileEditable ? `<button type="button" class="btn btn-ghost" style="padding:0.1rem 0.45rem; font-size:0.7rem;" onclick="closeContactInfoModal(); openProfileSectionModal('header', -1, 'pfPhone')">${IC.edit} Edit</button>` : ''}
      </div>
      ${p.phone
        ? `<a href="tel:${escapeHtml(p.phone)}" class="meta-link contact-val">${escapeHtml(p.phone)}</a>`
        : `<span class="contact-val" style="color:var(--muted);">Not added yet</span>`}
    </div>
    <div class="contact-row">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="contact-lbl">Location</span>
        ${profileEditable ? `<button type="button" class="btn btn-ghost" style="padding:0.1rem 0.45rem; font-size:0.7rem;" onclick="closeContactInfoModal(); openProfileSectionModal('header', -1, 'pfLocation')">${IC.edit} Edit</button>` : ''}
      </div>
      ${p.location
        ? `<a href="${escapeHtml(mapsHref)}" target="_blank" rel="noopener noreferrer" class="meta-link contact-val">${IC.pin} ${escapeHtml(p.location)} · Open in Maps ↗</a>`
        : `<span class="contact-val" style="color:var(--muted);">Not specified</span>`}
    </div>
    <div class="contact-row">
      <span class="contact-lbl">Institution / Organization</span>
      <span class="contact-val">${escapeHtml(p.institution)}</span>
    </div>
  `;
  document.getElementById('contactInfoModal').style.display = 'grid';
}
function closeContactInfoModal() { document.getElementById('contactInfoModal').style.display = 'none'; }

function openProfileSectionModal(section, editIdx = -1, focusId = '') {
  if (!requireSignedIn() || !profileEditable || !profileData) return;
  window._importedMentorAvatar = '';
  activeEditSection = section;
  activeEditIndex = Number(editIdx);
  const isEdit = activeEditIndex >= 0;
  const f = document.getElementById('profModalFields');
  document.getElementById('profModalMsg').textContent = '';
  document.getElementById('profModalSub').textContent = `Updating ${profileData.name}`;

  if (section === 'photo') {
    document.getElementById('profModalTitle').textContent = 'Update Profile Photo & Cover Banner';
    f.innerHTML = `
      <div style="display:grid; gap:0.45rem; padding:0.65rem; border:1px solid var(--border); border-radius:8px; background:var(--surface-alt);">
        <strong style="font-size:0.8rem;">Profile Photo (PNG, JPG, WEBP — max 8 MB)</strong>
        <div style="display:flex; align-items:center; gap:0.75rem;">
          <img id="pfAvatarPrev" src="${escapeHtml(profileData.avatarUrl || './acet-logo.jpg')}" alt="Avatar Preview" style="width:60px; height:60px; border-radius:50%; object-fit:cover; border:2px solid var(--primary);" />
          <div style="flex:1; display:grid; gap:0.35rem;">
            <input id="pfAvatarFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" class="inp" onchange="previewProfileImg(this, 'pfAvatarPrev')" />
            <label style="font-size:0.74rem; color:var(--muted); display:flex; align-items:center; gap:5px;">
              <input id="pfClearAvatar" type="checkbox" /> Reset profile photo to initials
            </label>
          </div>
        </div>
      </div>
      <div style="display:grid; gap:0.45rem; padding:0.65rem; border:1px solid var(--border); border-radius:8px; background:var(--surface-alt);">
        <strong style="font-size:0.8rem;">Cover Banner Image</strong>
        <img id="pfBannerPrev" src="${escapeHtml(profileData.bannerUrl || './images/institute.jpg')}" alt="Banner Preview" style="width:100%; height:95px; object-fit:cover; border-radius:6px; border:1px solid var(--border);" />
        <input id="pfBannerFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" class="inp" onchange="previewProfileImg(this, 'pfBannerPrev')" />
        <label style="font-size:0.74rem; color:var(--muted); display:flex; align-items:center; gap:5px;">
          <input id="pfClearBanner" type="checkbox" /> Reset banner to default campus image
        </label>
      </div>
    `;
  } else if (section === 'header') {
    document.getElementById('profModalTitle').textContent = 'Edit Intro, Location & LinkedIn Link';
    f.innerHTML = `
      <div>
        <label class="field-lbl">Full Name</label>
        <input id="pfName" class="inp" required value="${escapeHtml(profileData.name || '')}" placeholder="Full Name" />
      </div>
      <div>
        <label class="field-lbl">Headline</label>
        <input id="pfHeadline" class="inp" required value="${escapeHtml(profileData.headline)}" placeholder="Headline" />
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div>
          <label class="field-lbl">Pronouns</label>
          <input id="pfPronouns" class="inp" value="${escapeHtml(profileData.pronouns || '')}" placeholder="e.g., He/Him" />
        </div>
        <div>
          <label class="field-lbl">Location (City, State, Country)</label>
          <input id="pfLocation" class="inp" value="${escapeHtml(profileData.location || '')}" placeholder="Kinathukadavu, Coimbatore, Tamil Nadu, India" />
        </div>
      </div>
      <div>
        <label class="field-lbl">Institution / Company</label>
        <input id="pfInstitution" class="inp" value="${escapeHtml(profileData.institution || '')}" placeholder="College / Company" />
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div>
          <label class="field-lbl">Public Contact Email</label>
          <input id="pfContactEmail" class="inp" type="email" value="${escapeHtml(profileData.contactEmail || '')}" placeholder="email@acetcbe.edu.in" />
        </div>
        <div>
          <label class="field-lbl">Contact Number</label>
          <input id="pfPhone" class="inp" type="tel" value="${escapeHtml(profileData.phone || '')}" placeholder="+91 98765 43210" />
        </div>
      </div>
      <div>
        <label class="field-lbl">LinkedIn Profile URL</label>
        <input id="pfLinkedinUrl" class="inp" type="url" value="${escapeHtml(cleanLinkedinUrl(profileData.linkedinUrl) || '')}" placeholder="https://www.linkedin.com/in/..." />
      </div>
      <div style="padding:0.5rem 0.65rem; border-radius:8px; background:var(--surface-alt); border:1px solid var(--border); font-size:0.77rem; color:var(--muted);">
        Connections (<strong>${escapeHtml(profileData.connectionsCount ?? profileData.connections ?? 0)}</strong>) &amp; Followers (<strong>${escapeHtml(profileData.followersCount ?? profileData.followers ?? 0)}</strong>) are synced live from My Network.
      </div>
      <div style="display:grid; gap:0.4rem; padding:0.55rem; border:1px solid var(--border); border-radius:8px; background:var(--surface-alt);">
        <strong style="font-size:0.78rem;">Optional Photo &amp; Banner Upload</strong>
        <div class="grid-2" style="gap:0.45rem;">
          <div>
            <label class="field-lbl">Profile Photo</label>
            <input id="pfHeaderAvatarFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" class="inp" />
          </div>
          <div>
            <label class="field-lbl">Banner Image</label>
            <input id="pfHeaderBannerFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif" class="inp" />
          </div>
        </div>
      </div>
    `;
  } else if (section === 'public_url') {
    document.getElementById('profModalTitle').textContent = 'Edit Public Profile, LinkedIn & Language';
    f.innerHTML = `
      <div>
        <label class="field-lbl">Public Profile Handle / URL</label>
        <input id="pfPublicUrl" class="inp" required value="${escapeHtml(profileData.publicUrl || '')}" placeholder="www.linkedin.com/in/your-handle" />
      </div>
      <div>
        <label class="field-lbl">LinkedIn Profile Link (https://...)</label>
        <input id="pfLinkedinUrlOnly" class="inp" type="url" value="${escapeHtml(cleanLinkedinUrl(profileData.linkedinUrl) || '')}" placeholder="https://www.linkedin.com/in/your-profile" />
      </div>
      <div>
        <label class="field-lbl">Profile Language</label>
        <input id="pfLanguage" class="inp" required value="${escapeHtml(profileData.language || 'English')}" placeholder="English" />
      </div>
    `;
  } else if (section === 'featured_mentor') {
    const fm = profileData.featuredMentor || {};
    const ms = (profileView === 'mentor' ? profileData : currentMentorSummary) || profileData.mentorProfile || {};
    const exp0 = (ms.experience && ms.experience[0]) || {};
    const edu0 = (ms.education && ms.education[0]) || {};
    const staffList = [
      ...(currentUser && currentUser.role === 'staff' ? [{ ...currentUser, self: true }] : []),
      ...networkUsers.filter((u) => u.role === 'staff')
    ];
    const matchedStaff = staffList.find((u) =>
      (fm.mentorName && u.name === fm.mentorName) ||
      (ms.name && u.name === ms.name) ||
      (ms.contactEmail && u.email && u.email.toLowerCase() === ms.contactEmail.toLowerCase())
    );
    const importOpts = staffList.map((u) => ({
      id: u.id,
      name: `${u.name} — ${u.designation || 'Staff / Faculty'} (${u.branch || 'ACET'})${u.self ? ' [You]' : ''}`
    }));
    const roAttr = 'readonly tabindex="-1" style="background:var(--surface-alt); opacity:0.9; cursor:not-allowed;"';
    document.getElementById('profModalTitle').textContent = 'Create & Sync Mentor Profile';
    document.getElementById('profModalSub').textContent = 'Only select a Staff / Faculty profile below to auto-fill & link Mentor details (manual editing is disabled).';
    f.innerHTML = `
      <div style="padding:0.55rem 0.65rem; border:1px solid var(--border); border-radius:8px; background:var(--surface-alt);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <label class="field-lbl" style="margin:0;">Quick-Import Staff / Faculty Profile (auto-fills &amp; links profile)</label>
          <span class="badge">${importOpts.length} Staff</span>
        </div>
        <select id="pfFmUserId" class="inp" style="margin-top:0.35rem;" ${importOpts.length ? 'required' : ''} onchange="prefillMentorFromUser(this.value)">
          <option value="">-- Select a Staff / Faculty profile --</option>
          ${importOpts.map((u) => `<option value="${escapeHtml(u.id)}" ${matchedStaff && matchedStaff.id === u.id ? 'selected' : ''}>${escapeHtml(u.name)}</option>`).join('')}
        </select>
        ${!importOpts.length ? `
          <div style="font-size:0.72rem; color:var(--muted); margin-top:0.35rem; display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap;">
            <span>No Staff / Faculty accounts created yet — only Staff profiles appear here.</span>
            ${currentUser && currentUser.role === 'admin' ? `<button type="button" class="btn btn-outline" style="padding:0.16rem 0.5rem; font-size:0.71rem;" onclick="closeProfileSectionModal(); openUserModal('staff')">+ Add Staff</button>` : ''}
          </div>
        ` : ''}
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div>
          <label class="field-lbl">Mentor Name *</label>
          <input id="pfFmName" class="inp" ${roAttr} required value="${escapeHtml(fm.mentorName || ms.name || currentMentorName)}" placeholder="Select Staff / Faculty above" />
        </div>
        <div>
          <label class="field-lbl">Card Section Title</label>
          <input id="pfFmTitle" class="inp" ${roAttr} required value="${escapeHtml(fm.title || 'Featured Mentor & Community')}" placeholder="Featured Mentor & Community" />
        </div>
      </div>
      <div>
        <label class="field-lbl">Direct Mentor Profile / LinkedIn Link (https://...)</label>
        <input id="pfFmLinkedin" class="inp" ${roAttr} type="url" value="${escapeHtml(cleanLinkedinUrl(fm.linkedinUrl || ms.linkedinUrl) || '')}" placeholder="https://www.linkedin.com/in/..." />
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div>
          <label class="field-lbl">Mentor Headline / Designation</label>
          <input id="pfFmHeadline" class="inp" ${roAttr} value="${escapeHtml(ms.headline || '')}" placeholder="Professor & Head · Cloud & DevOps Mentor" />
        </div>
        <div>
          <label class="field-lbl">Location</label>
          <input id="pfFmLocation" class="inp" ${roAttr} value="${escapeHtml(ms.location || 'Kinathukadavu, Coimbatore, Tamil Nadu, India')}" placeholder="Coimbatore, Tamil Nadu, India" />
        </div>
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div>
          <label class="field-lbl">Institution / Organization</label>
          <input id="pfFmInstitution" class="inp" ${roAttr} value="${escapeHtml(ms.institution || 'Akshaya College of Engineering & Technology (Autonomous)')}" placeholder="ACET / Organization" />
        </div>
        <div>
          <label class="field-lbl">Contact Email</label>
          <input id="pfFmEmail" class="inp" ${roAttr} type="email" value="${escapeHtml(ms.contactEmail || '')}" placeholder="mentor@acetcbe.edu.in" />
        </div>
      </div>
      <div>
        <label class="field-lbl">About / Bio (synced to Mentor card &amp; Mentor profile)</label>
        <textarea id="pfFmDesc" class="inp" ${roAttr} rows="2" required placeholder="Select Staff / Faculty above to auto-fill bio...">${escapeHtml(fm.description || ms.about || '')}</textarea>
      </div>
      <div class="grid-2" style="gap:0.55rem;">
        <div>
          <label class="field-lbl">Skills (comma-separated)</label>
          <input id="pfFmSkills" class="inp" ${roAttr} value="${escapeHtml((ms.skills || []).join(', '))}" placeholder="AWS, Kubernetes, Career Mentoring" />
        </div>
        <div>
          <label class="field-lbl">Services (comma-separated)</label>
          <input id="pfFmServices" class="inp" ${roAttr} value="${escapeHtml((ms.services || []).join(', '))}" placeholder="Career Mentoring, Technical Guidance" />
        </div>
      </div>
      <div style="padding:0.55rem 0.65rem; border:1px solid var(--border); border-radius:8px; background:var(--surface-alt); display:grid; gap:0.45rem;">
        <strong style="font-size:0.75rem;">Primary Role &amp; Education (auto-filled from selected Staff)</strong>
        <div class="grid-3" style="gap:0.4rem;">
          <input id="pfFmExpTitle" class="inp" ${roAttr} value="${escapeHtml(exp0.title || '')}" placeholder="Role Title" />
          <input id="pfFmExpCompany" class="inp" ${roAttr} value="${escapeHtml(exp0.company || '')}" placeholder="Company / Dept" />
          <input id="pfFmExpPeriod" class="inp" ${roAttr} value="${escapeHtml(exp0.period || '')}" placeholder="Period (e.g. Present)" />
        </div>
        <div class="grid-3" style="gap:0.4rem;">
          <input id="pfFmEduSchool" class="inp" ${roAttr} value="${escapeHtml(edu0.school || '')}" placeholder="College / University" />
          <input id="pfFmEduDegree" class="inp" ${roAttr} value="${escapeHtml(edu0.degree || '')}" placeholder="Degree" />
          <input id="pfFmEduPeriod" class="inp" ${roAttr} value="${escapeHtml(edu0.period || '')}" placeholder="Years" />
        </div>
      </div>
    `;
  } else if (section === 'dashboard') {
    if (!currentUser || currentUser.role !== 'admin') return;
    const dash = profileData.dashboard || { profileViews: 0, postImpressions: 0, searchAppearances: 0 };
    document.getElementById('profModalTitle').textContent = 'Admin: Edit Dashboard Metrics';
    f.innerHTML = `
      <div class="grid-3" style="gap:0.45rem;">
        <div>
          <label class="field-lbl">Profile Views</label>
          <input id="pfDashViews" class="inp" type="number" min="0" required value="${escapeHtml(dash.profileViews ?? 0)}" />
        </div>
        <div>
          <label class="field-lbl">Post Impressions (0 = Auto)</label>
          <input id="pfDashImp" class="inp" type="number" min="0" required value="${escapeHtml(dash.postImpressions ?? 0)}" />
        </div>
        <div>
          <label class="field-lbl">Search Appearances</label>
          <input id="pfDashSearch" class="inp" type="number" min="0" required value="${escapeHtml(dash.searchAppearances ?? 0)}" />
        </div>
      </div>
      <div style="font-size:0.73rem; color:var(--muted);">
        Only Placement Admin can adjust Dashboard metrics. Set Post Impressions to <strong>0</strong> to auto-sync live from Feed posts, likes, and comments.
      </div>
    `;
  } else if (section === 'about') {
    document.getElementById('profModalTitle').textContent = 'Edit About';
    f.innerHTML = `<textarea id="pfAbout" class="inp" rows="6" required placeholder="Summarize your experience, technical stack, and goals...">${escapeHtml(profileData.about)}</textarea>`;
  } else if (section === 'service') {
    document.getElementById('profModalTitle').textContent = 'Add Service';
    f.innerHTML = `<input id="pfService" class="inp" required placeholder="e.g., Cloud Management, IT Consulting, Web Development, Training" />`;
  } else if (section === 'services_edit') {
    document.getElementById('profModalTitle').textContent = 'Edit All Services';
    f.innerHTML = `<textarea id="pfServicesBulk" class="inp" rows="3" placeholder="Comma-separated services...">${escapeHtml((profileData.services || []).join(', '))}</textarea>`;
  } else if (section === 'skill') {
    document.getElementById('profModalTitle').textContent = 'Add Skill';
    f.innerHTML = `<input id="pfSkill" class="inp" required placeholder="e.g., Kubernetes, AWS, Terraform, Python, React" />`;
  } else if (section === 'skills_edit') {
    document.getElementById('profModalTitle').textContent = 'Edit All Skills';
    f.innerHTML = `<textarea id="pfSkillsBulk" class="inp" rows="4" placeholder="Comma-separated skills...">${escapeHtml((profileData.skills || []).join(', '))}</textarea>`;
  } else if (section === 'apps_edit') {
    document.getElementById('profModalTitle').textContent = 'Edit Connected Apps & Tools';
    f.innerHTML = `<input id="pfAppsBulk" class="inp" placeholder="Comma-separated apps (e.g., GitHub, Docker, AWS)" value="${escapeHtml((profileData.connectedApps || []).join(', '))}" />`;
  } else if (section === 'experience') {
    const item = isEdit ? (profileData.experience || [])[activeEditIndex] || {} : {};
    document.getElementById('profModalTitle').textContent = isEdit ? 'Edit Internship / Experience' : 'Add Internship or Experience';
    f.innerHTML = `
      <input id="pfExpTitle" class="inp" required value="${escapeHtml(item.title || '')}" placeholder="Role Title (e.g., Cloud & DevOps Intern)" />
      <div class="grid-2" style="gap:0.45rem;">
        <input id="pfExpCompany" class="inp" required value="${escapeHtml(item.company || '')}" placeholder="Company / Organization" />
        <select id="pfExpType" class="inp">
          ${['Internship', 'Full-time', 'Part-time', 'Freelance'].map((t) =>
            `<option value="${t}" ${item.type === t ? 'selected' : ''}>${t}</option>`
          ).join('')}
        </select>
      </div>
      <div class="grid-2" style="gap:0.45rem;">
        <input id="pfExpPeriod" class="inp" required value="${escapeHtml(item.period || '')}" placeholder="Dates (e.g., Jun 2026 - Aug 2026)" />
        <input id="pfExpLoc" class="inp" value="${escapeHtml(item.location || '')}" placeholder="Location (e.g., Coimbatore · Hybrid)" />
      </div>
      <textarea id="pfExpDesc" class="inp" rows="3" placeholder="Key responsibilities & projects...">${escapeHtml(item.desc || '')}</textarea>
      <input id="pfExpSkills" class="inp" value="${escapeHtml((item.skills || []).join(', '))}" placeholder="Skills used (comma-separated: Docker, AWS, CI/CD)" />
    `;
  } else if (section === 'education') {
    const item = isEdit ? (profileData.education || [])[activeEditIndex] || {} : {};
    document.getElementById('profModalTitle').textContent = isEdit ? 'Edit Education' : 'Add Education';
    f.innerHTML = `
      <input id="pfEduSchool" class="inp" required value="${escapeHtml(item.school || '')}" placeholder="School / College Name" />
      <input id="pfEduDegree" class="inp" required value="${escapeHtml(item.degree || '')}" placeholder="Degree & Branch (e.g., B.E. Computer Science)" />
      <div class="grid-2" style="gap:0.45rem;">
        <input id="pfEduPeriod" class="inp" required value="${escapeHtml(item.period || '')}" placeholder="Years (e.g., 2023 – 2027)" />
        <input id="pfEduGrade" class="inp" value="${escapeHtml(item.grade || '')}" placeholder="Grade / CGPA (e.g., 8.6 CGPA)" />
      </div>
      <textarea id="pfEduAct" class="inp" rows="2" placeholder="Activities & societies (clubs, hackathons, NSS)...">${escapeHtml(item.activities || '')}</textarea>
    `;
  } else if (section === 'certification') {
    const item = isEdit ? (profileData.certifications || [])[activeEditIndex] || {} : {};
    document.getElementById('profModalTitle').textContent = isEdit ? 'Edit License or Certification' : 'Add License or Certification';
    f.innerHTML = `
      <input id="pfCertName" class="inp" required value="${escapeHtml(item.name || '')}" placeholder="Certification Name (e.g., AWS Solutions Architect)" />
      <div class="grid-2" style="gap:0.45rem;">
        <input id="pfCertIssuer" class="inp" required value="${escapeHtml(item.issuer || '')}" placeholder="Issuing Organization (e.g., AWS / NPTEL)" />
        <input id="pfCertDate" class="inp" required value="${escapeHtml(item.date || '')}" placeholder="Issue Year / Month (e.g., 2026)" />
      </div>
      <input id="pfCertUrl" class="inp" type="url" value="${escapeHtml(item.credentialUrl || '')}" placeholder="Credential URL (optional https://...)" />
    `;
  }
  document.getElementById('profileSectionModal').style.display = 'grid';
  if (focusId) {
    const fel = document.getElementById(focusId);
    if (fel) setTimeout(() => { fel.focus(); if (fel.select) fel.select(); }, 40);
  }
}
function closeProfileSectionModal() { activeEditIndex = -1; document.getElementById('profileSectionModal').style.display = 'none'; }

function previewProfileImg(input, imgId) {
  const file = input.files && input.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    const el = document.getElementById(imgId);
    if (el) el.src = r.result;
  };
  r.readAsDataURL(file);
}

async function saveProfilePayload(patchObj) {
  const q = profileView === 'mentor' ? '?view=mentor' : '';
  const res = await apiFetch(`/api/profile${q}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patchObj)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update profile.');
  profileData = data.profile;
  if (data.mentorName) currentMentorName = data.mentorName;
  if (data.mentorLinkedinUrl !== undefined) currentMentorLinkedin = cleanLinkedinUrl(data.mentorLinkedinUrl);
  if (data.mentorSummary) currentMentorSummary = data.mentorSummary;
  if (data.user && profileView !== 'mentor') {
    studentProfile.name = data.user.name;
    studentProfile.headline = data.user.headline;
    studentProfile.location = data.profile?.location || studentProfile.location || '';
    studentProfile.phone = data.profile?.phone || studentProfile.phone || '';
    studentProfile.avatarUrl = data.user.avatarUrl || '';
    studentProfile.bannerUrl = data.user.bannerUrl || './images/institute.jpg';
    studentProfile.linkedinUrl = cleanLinkedinUrl(data.user.linkedinUrl || studentProfile.linkedinUrl || '');
  }
  renderCurrentPage();
}

async function prefillMentorFromUser(uid) {
  if (!uid) return;
  const msgEl = document.getElementById('profModalMsg');
  try {
    const res = await fetch(`/api/profile?userId=${encodeURIComponent(uid)}`, { headers: authHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    const u = data.profile;
    if (!u) return;
    const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.value = v || ''; };
    setVal('pfFmName', u.name);
    setVal('pfFmLinkedin', cleanLinkedinUrl(u.linkedinUrl) || (u.publicUrl ? `https://${u.publicUrl}` : ''));
    setVal('pfFmHeadline', u.headline);
    setVal('pfFmLocation', u.location);
    setVal('pfFmInstitution', u.institution);
    setVal('pfFmEmail', u.contactEmail || u.email);
    setVal('pfFmDesc', u.about);
    setVal('pfFmSkills', (u.skills || []).join(', '));
    setVal('pfFmServices', (u.services || []).join(', '));
    setVal('pfFmExpTitle', u.experience?.[0]?.title || '');
    setVal('pfFmExpCompany', u.experience?.[0]?.company || '');
    setVal('pfFmExpPeriod', u.experience?.[0]?.period || '');
    setVal('pfFmEduSchool', u.education?.[0]?.school || '');
    setVal('pfFmEduDegree', u.education?.[0]?.degree || '');
    setVal('pfFmEduPeriod', u.education?.[0]?.period || '');
    window._importedMentorAvatar = u.avatarUrl || '';
    if (msgEl) {
      msgEl.style.color = 'var(--green)';
      msgEl.textContent = `Imported ${u.name}'s profile details — click Save to create & sync Mentor.`;
    }
  } catch {}
}

async function submitProfileSection(e) {
  e.preventDefault();
  const msgEl = document.getElementById('profModalMsg');
  msgEl.style.color = 'var(--primary)';
  msgEl.textContent = '';
  try {
    const patch = {};
    const isEdit = activeEditIndex >= 0;
    if (activeEditSection === 'photo') {
      const avFile = document.getElementById('pfAvatarFile').files?.[0];
      const bnFile = document.getElementById('pfBannerFile').files?.[0];
      if (document.getElementById('pfClearAvatar').checked) {
        patch.avatarUrl = '';
      } else if (avFile) {
        msgEl.textContent = 'Uploading profile photo...';
        const upAv = await uploadFileToServer(avFile, 'image');
        patch.avatarUrl = upAv.url;
      }
      if (document.getElementById('pfClearBanner').checked) {
        patch.bannerUrl = './images/institute.jpg';
      } else if (bnFile) {
        msgEl.textContent = 'Uploading cover banner...';
        const upBn = await uploadFileToServer(bnFile, 'image');
        patch.bannerUrl = upBn.url;
      }
      msgEl.textContent = 'Saving profile images...';
    } else if (activeEditSection === 'header') {
      patch.name = document.getElementById('pfName').value.trim();
      patch.headline = document.getElementById('pfHeadline').value.trim();
      patch.pronouns = document.getElementById('pfPronouns').value.trim();
      patch.location = document.getElementById('pfLocation').value.trim();
      patch.institution = document.getElementById('pfInstitution').value.trim();
      patch.contactEmail = document.getElementById('pfContactEmail').value.trim();
      patch.phone = document.getElementById('pfPhone').value.trim();
      patch.linkedinUrl = cleanLinkedinUrl(document.getElementById('pfLinkedinUrl').value);
      const hAv = document.getElementById('pfHeaderAvatarFile')?.files?.[0];
      const hBn = document.getElementById('pfHeaderBannerFile')?.files?.[0];
      if (hAv) {
        msgEl.textContent = 'Uploading profile photo...';
        patch.avatarUrl = (await uploadFileToServer(hAv, 'image')).url;
      }
      if (hBn) {
        msgEl.textContent = 'Uploading banner image...';
        patch.bannerUrl = (await uploadFileToServer(hBn, 'image')).url;
      }
    } else if (activeEditSection === 'public_url') {
      patch.publicUrl = document.getElementById('pfPublicUrl').value.trim();
      patch.linkedinUrl = cleanLinkedinUrl(document.getElementById('pfLinkedinUrlOnly').value);
      patch.language = document.getElementById('pfLanguage').value.trim() || 'English';
    } else if (activeEditSection === 'featured_mentor') {
      const selEl = document.getElementById('pfFmUserId');
      if (selEl && selEl.options.length > 1 && !selEl.value) {
        throw new Error('Please select a Staff / Faculty profile from Quick-Import.');
      }
      const mName = document.getElementById('pfFmName').value.trim();
      const mTitle = document.getElementById('pfFmTitle').value.trim();
      const mDesc = document.getElementById('pfFmDesc').value.trim();
      const mLinkedin = cleanLinkedinUrl(document.getElementById('pfFmLinkedin').value);
      const mHeadline = document.getElementById('pfFmHeadline').value.trim();
      const mLocation = document.getElementById('pfFmLocation').value.trim();
      const mInst = document.getElementById('pfFmInstitution').value.trim();
      const mEmail = document.getElementById('pfFmEmail').value.trim();
      const mSkills = document.getElementById('pfFmSkills').value.split(',').map((s) => s.trim()).filter(Boolean);
      const mServices = document.getElementById('pfFmServices').value.split(',').map((s) => s.trim()).filter(Boolean);
      const expTitle = document.getElementById('pfFmExpTitle').value.trim();
      const expComp = document.getElementById('pfFmExpCompany').value.trim();
      const expPeriod = document.getElementById('pfFmExpPeriod').value.trim();
      const eduSchool = document.getElementById('pfFmEduSchool').value.trim();
      const eduDeg = document.getElementById('pfFmEduDegree').value.trim();
      const eduPeriod = document.getElementById('pfFmEduPeriod').value.trim();

      const fmObj = {
        title: mTitle || 'Featured Mentor & Community',
        mentorName: mName,
        description: mDesc,
        linkedinUrl: mLinkedin
      };
      const baseM = (profileView === 'mentor' ? profileData : currentMentorSummary) || {};
      const mAvatar = window._importedMentorAvatar || baseM.avatarUrl || '';
      window._importedMentorAvatar = '';

      const expList = [...(baseM.experience || [])];
      if (expTitle || expComp) {
        const expEntry = {
          title: expTitle || 'Mentor',
          company: expComp || mInst || 'ACET',
          type: 'Full-time',
          period: expPeriod || 'Present',
          location: mLocation || 'Coimbatore, Tamil Nadu · On-site',
          desc: mDesc,
          skills: mSkills.slice(0, 4)
        };
        if (expList.length) expList[0] = expEntry;
        else expList.unshift(expEntry);
      }
      const eduList = [...(baseM.education || [])];
      if (eduSchool || eduDeg) {
        const eduEntry = {
          school: eduSchool || mInst || 'ACET',
          degree: eduDeg || 'Engineering & Technology',
          period: eduPeriod || '',
          grade: '',
          activities: ''
        };
        if (eduList.length) eduList[0] = eduEntry;
        else eduList.unshift(eduEntry);
      }

      const syncedMentor = {
        ...baseM,
        name: mName,
        headline: mHeadline || baseM.headline || `Mentor · ${mInst || 'ACET'}`,
        location: mLocation || baseM.location || 'Kinathukadavu, Coimbatore, Tamil Nadu, India',
        institution: mInst || baseM.institution || 'Akshaya College of Engineering & Technology (Autonomous)',
        contactEmail: mEmail || baseM.contactEmail || '',
        linkedinUrl: mLinkedin,
        publicUrl: mLinkedin ? mLinkedin.replace(/^https?:\/\//, '').replace(/\/+$/, '') : (baseM.publicUrl || 'acet.edu.in/in/mentor'),
        avatarUrl: mAvatar,
        about: mDesc,
        skills: mSkills.length ? mSkills : (baseM.skills || []),
        services: mServices.length ? mServices : (baseM.services || []),
        experience: expList,
        education: eduList,
        featuredMentor: fmObj
      };

      if (profileView === 'mentor') {
        Object.assign(patch, syncedMentor);
        delete patch.id;
      } else {
        patch.featuredMentor = fmObj;
        patch.mentorProfile = syncedMentor;
      }
      msgEl.textContent = 'Creating & syncing Mentor profile...';
    } else if (activeEditSection === 'dashboard') {
      patch.dashboard = {
        profileViews: Number(document.getElementById('pfDashViews').value) || 0,
        postImpressions: Number(document.getElementById('pfDashImp').value) || 0,
        searchAppearances: Number(document.getElementById('pfDashSearch').value) || 0
      };
    } else if (activeEditSection === 'about') {
      patch.about = document.getElementById('pfAbout').value.trim();
    } else if (activeEditSection === 'service') {
      const val = document.getElementById('pfService').value.trim();
      patch.services = [...(profileData.services || []), val];
    } else if (activeEditSection === 'services_edit') {
      patch.services = document.getElementById('pfServicesBulk').value.split(',').map((s) => s.trim()).filter(Boolean);
    } else if (activeEditSection === 'skill') {
      const val = document.getElementById('pfSkill').value.trim();
      patch.skills = [...(profileData.skills || []), val];
    } else if (activeEditSection === 'skills_edit') {
      patch.skills = document.getElementById('pfSkillsBulk').value.split(',').map((s) => s.trim()).filter(Boolean);
    } else if (activeEditSection === 'apps_edit') {
      patch.connectedApps = document.getElementById('pfAppsBulk').value.split(',').map((s) => s.trim()).filter(Boolean);
    } else if (activeEditSection === 'experience') {
      const item = {
        title: document.getElementById('pfExpTitle').value.trim(),
        company: document.getElementById('pfExpCompany').value.trim(),
        type: document.getElementById('pfExpType').value,
        period: document.getElementById('pfExpPeriod').value.trim(),
        location: document.getElementById('pfExpLoc').value.trim(),
        desc: document.getElementById('pfExpDesc').value.trim(),
        skills: document.getElementById('pfExpSkills').value.split(',').map((s) => s.trim()).filter(Boolean)
      };
      const list = [...(profileData.experience || [])];
      if (isEdit && activeEditIndex < list.length) list[activeEditIndex] = item;
      else list.unshift(item);
      patch.experience = list;
    } else if (activeEditSection === 'education') {
      const item = {
        school: document.getElementById('pfEduSchool').value.trim(),
        degree: document.getElementById('pfEduDegree').value.trim(),
        period: document.getElementById('pfEduPeriod').value.trim(),
        grade: document.getElementById('pfEduGrade').value.trim(),
        activities: document.getElementById('pfEduAct').value.trim()
      };
      const list = [...(profileData.education || [])];
      if (isEdit && activeEditIndex < list.length) list[activeEditIndex] = item;
      else list.unshift(item);
      patch.education = list;
    } else if (activeEditSection === 'certification') {
      const item = {
        name: document.getElementById('pfCertName').value.trim(),
        issuer: document.getElementById('pfCertIssuer').value.trim(),
        date: document.getElementById('pfCertDate').value.trim(),
        credentialUrl: document.getElementById('pfCertUrl').value.trim()
      };
      const list = [...(profileData.certifications || [])];
      if (isEdit && activeEditIndex < list.length) list[activeEditIndex] = item;
      else list.unshift(item);
      patch.certifications = list;
    }
    await saveProfilePayload(patch);
    closeProfileSectionModal();
  } catch (err) {
    msgEl.style.color = 'var(--red)';
    msgEl.textContent = err.message;
  }
}

async function removeProfileItem(field, idx) {
  if (!profileEditable || !profileData) return;
  const list = [...(profileData[field] || [])];
  list.splice(idx, 1);
  await saveProfilePayload({ [field]: list });
}

boot().catch(() => {});
