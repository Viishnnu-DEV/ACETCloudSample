import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import threading
import time
import urllib.parse
import urllib.request
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
DB_PATH = ROOT / "data" / "db.json"
ENV_PATH = ROOT / ".env"
START_TIME = time.time()
SESSION_TTL_SEC = 24 * 60 * 60
RATE_LOCK = threading.Lock()
RATE_BUCKETS = {}


def load_env(name, default=""):
    val = os.environ.get(name, "").strip()
    if val:
        return val
    if ENV_PATH.exists():
        for line in ENV_PATH.read_text(encoding="utf-8").splitlines():
            if line.strip().startswith(f"{name}="):
                raw = line.split("=", 1)[1].strip().strip('"').strip("'")
                if raw:
                    return raw
    return default


SESSION_SECRET = load_env("SESSION_SECRET")
if not SESSION_SECRET or SESSION_SECRET == "change_this_to_a_long_random_secret_in_production":
    SESSION_SECRET = secrets.token_hex(32)


def load_gemini_key():
    val = load_env("GEMINI_API_KEY")
    return "" if val == "your_gemini_api_key_here" else val


def read_db():
    return json.loads(DB_PATH.read_text(encoding="utf-8"))


def write_db(data):
    DB_PATH.write_text(json.dumps(data, indent=2), encoding="utf-8")


def hash_password(password):
    salt = secrets.token_hex(16)
    derived = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt), 100000).hex()
    return f"pbkdf2_sha256${salt}${derived}"


def verify_password(password, stored_hash):
    parts = str(stored_hash or "").split("$")
    if len(parts) != 3 or parts[0] != "pbkdf2_sha256":
        return False
    _, salt, expected_hex = parts
    derived = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt), 100000).hex()
    return hmac.compare_digest(derived, expected_hex)


def b64url_encode(data_bytes):
    return base64.urlsafe_b64encode(data_bytes).rstrip(b"=").decode("ascii")


def b64url_decode(s):
    pad = "=" * (-len(s) % 4)
    return base64.urlsafe_b64decode(s + pad)


def sign_token(user, sid):
    payload = {
        "sub": user["id"],
        "email": user["email"],
        "role": user["role"],
        "name": user["name"],
        "sid": sid,
        "exp": int(time.time()) + SESSION_TTL_SEC,
    }
    payload_b64 = b64url_encode(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    sig = b64url_encode(hmac.new(SESSION_SECRET.encode("utf-8"), payload_b64.encode("ascii"), hashlib.sha256).digest())
    return f"{payload_b64}.{sig}"


def issue_device_session(db, user, user_agent=""):
    replaced = bool(user.get("activeSessionId"))
    sid = secrets.token_hex(16)
    user["activeSessionId"] = sid
    user["lastLoginAt"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    user["lastDevice"] = str(user_agent or "Browser")[:120]
    write_db(db)
    token = sign_token(user, sid)
    cookie = f"acet_session={urllib.parse.quote(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age={SESSION_TTL_SEC}"
    return token, cookie, replaced


def verify_token(token):
    if not token or "." not in token:
        return None
    payload_b64, sig = token.split(".", 1)
    expected_sig = b64url_encode(
        hmac.new(SESSION_SECRET.encode("utf-8"), payload_b64.encode("ascii"), hashlib.sha256).digest()
    )
    if not hmac.compare_digest(sig, expected_sig):
        return None
    try:
        payload = json.loads(b64url_decode(payload_b64).decode("utf-8"))
        if int(payload.get("exp", 0)) < int(time.time()):
            return None
        return payload
    except Exception:
        return None


DEFAULT_MENTOR_PROFILE = {
    "id": "mentor-acet",
    "name": "ACET Placement Mentor",
    "pronouns": "",
    "email": "placement@acetcbe.edu.in",
    "contactEmail": "info@acetcbe.edu.in",
    "headline": "Training & Placement Cell · Industry & Career Mentor | Akshaya College of Engineering & Technology (Autonomous)",
    "location": "Kinathukadavu, Coimbatore, Tamil Nadu, India",
    "institution": "Akshaya College of Engineering & Technology (Autonomous)",
    "connections": 0,
    "followers": 0,
    "publicUrl": "www.acetcbe.edu.in",
    "linkedinUrl": "https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/",
    "language": "English",
    "dashboard": {"profileViews": 0, "postImpressions": 0, "searchAppearances": 0},
    "about": (
        "ACET Training & Placement Cell works directly with faculty mentors, alumni, and industry partners to guide "
        "Akshaya College of Engineering & Technology students across Cloud, Full-Stack Software, AI/Data Science, and Core Engineering tracks.\n\n"
        "• Career Tracks: Software Development, Cloud & DevOps, Embedded & Robotics, Data Analytics\n"
        "• Readiness Programs: Aptitude Bootcamps, Coding Assessments, Mock Technical & HR Interviews, Resume Clinics"
    ),
    "services": [
        "Career Mentoring",
        "Placement Training",
        "Technical Interview Prep",
        "Resume Review",
        "Industry Internships",
        "Cloud & Coding Workshops"
    ],
    "experience": [
        {
            "title": "Training & Placement Cell Mentor",
            "company": "Akshaya College of Engineering & Technology (Autonomous)",
            "type": "Full-time",
            "period": "Present",
            "location": "Kinathukadavu, Coimbatore, Tamil Nadu, India · On-site",
            "desc": "Mentoring ACET undergraduate and postgraduate engineering cohorts through placement drives, coding labs, cloud projects, and corporate interview readiness.",
            "skills": ["Placement Mentoring", "Technical Readiness", "Career Guidance", "Industry Relations"]
        }
    ],
    "education": [
        {
            "school": "Akshaya College of Engineering & Technology (Autonomous)",
            "degree": "Approved by AICTE · Affiliated to Anna University · NAAC & NBA Accredited",
            "period": "TNEA Code: 2763",
            "grade": "",
            "activities": "Coding Club, Robotics & 3D Printing Lab, Innovation & Entrepreneurship Cell"
        }
    ],
    "certifications": [
        {
            "name": "Industry Readiness & Campus Placement Mentoring",
            "issuer": "ACET Centre for Excellence & Placement Cell",
            "date": "2026",
            "credentialUrl": "https://www.acetcbe.edu.in/"
        }
    ],
    "skills": [
        "Career Mentoring", "Cloud Computing", "Full-Stack Development",
        "Data Structures & Algorithms", "DevOps & CI/CD", "Interview Preparation", "Project Guidance"
    ],
    "connectedApps": ["LinkedIn", "GitHub", "NPTEL"],
    "avatarUrl": "",
    "bannerUrl": "./images/institute.jpg",
    "featuredMentor": {
        "title": "Featured Mentor & Community",
        "description": "Connect with ACET Faculty Mentors, Placement Officers, and placed alumni across top recruiters.",
        "mentorName": "ACET Placement Mentor",
        "linkedinUrl": "https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/"
    }
}


def normalize_linkedin_url(raw):
    lu = str(raw or "").strip()
    if not lu or not lu.startswith(("https://", "http://")):
        return ""
    try:
        parsed = urllib.parse.urlparse(lu)
        if "linkedin.com" in parsed.netloc.lower() and "/authwall" in parsed.path.lower():
            qs = urllib.parse.parse_qs(parsed.query)
            redir = (qs.get("sessionRedirect") or [""])[0].strip()
            if redir.startswith(("https://", "http://")):
                return redir
    except Exception:
        pass
    return lu


def compute_live_user_metrics(u, db):
    if not u or not db:
        return {
            "connectionsCount": 0,
            "followersCount": 0,
            "connectionsPreview": [],
            "followersPreview": [],
            "followingCount": 0,
            "followingPreview": [],
            "dashboard": {
                "profileViews": 0,
                "postImpressions": 0,
                "searchAppearances": 0,
                "postsCount": 0,
                "totalLikes": 0,
                "totalComments": 0,
                "applicationsCount": 0,
                "recentViewers": [],
            },
        }
    users = db.get("users", [])
    users_by_id = {x["id"]: x for x in users}
    uid = u["id"]
    prof = u.get("profile") or {}
    stored_dash = prof.get("dashboard") or {}

    conn_ids = [cid for cid in dict.fromkeys(u.get("connections") or []) if cid in users_by_id and cid != uid]
    following_ids = [fid for fid in dict.fromkeys(u.get("following") or []) if fid in users_by_id and fid != uid]
    explicit_followers = [x["id"] for x in users if x["id"] != uid and uid in (x.get("following") or [])]
    incoming_conns = [x["id"] for x in users if x["id"] != uid and uid in (x.get("connections") or [])]
    follower_ids = list(dict.fromkeys([*explicit_followers, *incoming_conns]))

    def user_brief(x):
        xp = x.get("profile") or {}
        return {
            "id": x["id"],
            "name": x["name"],
            "role": x.get("role", "student"),
            "branch": x.get("branch", "CSE"),
            "designation": x.get("designation", ""),
            "headline": x.get("headline", ""),
            "avatarUrl": xp.get("avatarUrl", ""),
        }

    connections_preview = [user_brief(users_by_id[cid]) for cid in conn_ids]
    followers_preview = [user_brief(users_by_id[fid]) for fid in follower_ids]
    following_preview = [user_brief(users_by_id[fid]) for fid in following_ids]

    posts = db.get("posts", [])
    own_posts = [p for p in posts if p.get("ownerId") == uid or (u.get("role") == "admin" and not p.get("ownerId"))]
    total_likes = sum(int(p.get("likes") or 0) for p in own_posts)
    total_comments = sum(len(p.get("comments") or []) for p in own_posts)
    live_impressions = sum(int(p.get("impressions") or 0) + int(p.get("likes") or 0) + len(p.get("comments") or []) for p in own_posts)
    apps_count = sum(1 for a in db.get("applications", []) if a.get("userId") == uid or a.get("email") == u.get("email"))
    recent_viewers = list(stored_dash.get("recentViewers") or [])
    views_count = max(int(stored_dash.get("profileViews") or 0), len(recent_viewers))
    search_count = int(stored_dash.get("searchAppearances") or 0)
    manual_imp = int(stored_dash.get("postImpressionsOverride") or 0)
    post_impressions = manual_imp if manual_imp > 0 else live_impressions

    return {
        "connectionsCount": len(conn_ids),
        "followersCount": len(follower_ids),
        "followingCount": len(following_ids),
        "connectionsPreview": connections_preview,
        "followersPreview": followers_preview,
        "followingPreview": following_preview,
        "dashboard": {
            "profileViews": views_count,
            "postImpressions": post_impressions,
            "searchAppearances": search_count,
            "postsCount": len(own_posts),
            "totalLikes": total_likes,
            "totalComments": total_comments,
            "applicationsCount": apps_count,
            "recentViewers": recent_viewers,
        },
    }


def apply_live_mentor_metrics(mentor_prof, owner_u, db):
    users = db.get("users", [])
    m_email = str(mentor_prof.get("contactEmail") or "").strip().lower()
    m_pub = str(mentor_prof.get("publicUrl") or "").strip().lower()
    matched_u = next(
        (
            x for x in users
            if (m_email and str(x.get("email") or "").strip().lower() == m_email)
            or (m_pub and m_pub.endswith(f"/in/{x['id']}"))
        ),
        None,
    )
    target_u = matched_u or owner_u
    if target_u:
        metrics = compute_live_user_metrics(target_u, db)
        mentor_prof["connections"] = metrics["connectionsCount"]
        mentor_prof["connectionsCount"] = metrics["connectionsCount"]
        mentor_prof["connectionsPreview"] = metrics["connectionsPreview"]
        mentor_prof["followers"] = metrics["followersCount"]
        mentor_prof["followersCount"] = metrics["followersCount"]
        mentor_prof["followersPreview"] = metrics["followersPreview"]
        mentor_prof["followingCount"] = metrics["followingCount"]
        mentor_prof["followingPreview"] = metrics["followingPreview"]
        mentor_prof["dashboard"] = metrics["dashboard"]
        if matched_u:
            mentor_prof["linkedUserId"] = matched_u["id"]
    else:
        mentor_prof["connections"] = 0
        mentor_prof["connectionsCount"] = 0
        mentor_prof["connectionsPreview"] = []
        mentor_prof["followers"] = 0
        mentor_prof["followersCount"] = 0
        mentor_prof["followersPreview"] = []
        mentor_prof["followingCount"] = 0
        mentor_prof["followingPreview"] = []
        mentor_prof["dashboard"] = {
            "profileViews": 0, "postImpressions": 0, "searchAppearances": 0,
            "postsCount": 0, "totalLikes": 0, "totalComments": 0, "applicationsCount": 0, "recentViewers": [],
        }
    return mentor_prof


def get_mentor_profile(db):
    stored = db.get("mentorProfile") or {}
    merged = dict(DEFAULT_MENTOR_PROFILE)
    merged.update({k: v for k, v in stored.items() if v is not None})
    merged["linkedinUrl"] = normalize_linkedin_url(merged.get("linkedinUrl", ""))
    return apply_live_mentor_metrics(merged, None, db)


def get_user_mentor_profile(u, db):
    base = get_mentor_profile(db)
    if not u:
        return base
    stored_prof = u.get("profile") or {}
    stored_m = stored_prof.get("mentorProfile")
    stored_fm = stored_prof.get("featuredMentor") or {}
    if isinstance(stored_m, dict) and str(stored_m.get("name") or "").strip():
        merged = dict(base)
        merged.update({k: v for k, v in stored_m.items() if v is not None})
        merged["id"] = stored_m.get("id") or f"mentor-{u['id']}"
        merged["linkedinUrl"] = normalize_linkedin_url(merged.get("linkedinUrl", ""))
        merged["featuredMentor"] = stored_fm or base.get("featuredMentor")
        return apply_live_mentor_metrics(merged, u, db)
    fm_name = str(stored_fm.get("mentorName") or "").strip()
    if fm_name:
        fm_li = normalize_linkedin_url(stored_fm.get("linkedinUrl") or "")
        inst = stored_prof.get("institution") or "Akshaya College of Engineering & Technology (Autonomous)"
        loc = stored_prof.get("location") or "Kinathukadavu, Coimbatore, Tamil Nadu, India"
        desc = str(stored_fm.get("description") or "").strip() or f"Featured Mentor connected with {u.get('name', 'ACET')}."
        res_m = {
            "id": f"mentor-{u['id']}",
            "name": fm_name,
            "pronouns": "",
            "email": "",
            "contactEmail": stored_prof.get("contactEmail") or u.get("email", ""),
            "headline": f"Mentor · {inst}",
            "location": loc,
            "institution": inst,
            "publicUrl": fm_li.replace("https://", "").replace("http://", "").rstrip("/") if fm_li else f"acet.edu.in/in/{u['id']}/mentor",
            "linkedinUrl": fm_li,
            "language": "English",
            "avatarUrl": "",
            "bannerUrl": "./images/institute.jpg",
            "about": desc,
            "services": ["Career Mentoring", "Technical Guidance", "Project Review", "Placement Readiness"],
            "experience": [{
                "title": "Faculty / Industry Mentor",
                "company": inst,
                "type": "Full-time",
                "period": "Present",
                "location": loc,
                "desc": desc,
                "skills": ["Mentoring", "Career Guidance", "Engineering Leadership"]
            }],
            "education": stored_prof.get("education") or [],
            "certifications": [],
            "skills": ["Technical Mentoring", "Career Strategy", "Academic & Industry Guidance"],
            "connectedApps": ["LinkedIn", "GitHub"],
            "featuredMentor": stored_fm
        }
        return apply_live_mentor_metrics(res_m, u, db)
    merged = dict(base)
    if stored_fm:
        merged["featuredMentor"] = stored_fm
    return apply_live_mentor_metrics(merged, u, db)


def build_user_profile(u, db=None):
    stored = u.get("profile") or {}
    branch = u.get("branch", "CSE")
    role = u.get("role", "student")
    is_admin = role == "admin"
    is_staff = role == "staff"
    designation = u.get("designation") or ("Faculty / Staff" if is_staff else "")
    metrics = compute_live_user_metrics(u, db)
    default_headline = (
        "Training & Placement Cell · Akshaya College of Engineering & Technology (Autonomous)"
        if is_admin
        else f"{designation} · Dept. of {branch} · Akshaya College of Engineering & Technology (Autonomous)"
        if is_staff
        else f"B.E./B.Tech. {branch} · Akshaya College of Engineering & Technology"
    )
    return {
        "id": u["id"],
        "name": u["name"],
        "role": role,
        "pronouns": stored.get("pronouns", ""),
        "email": u["email"],
        "contactEmail": stored.get("contactEmail", u["email"]),
        "phone": stored.get("phone", ""),
        "resumeUrl": stored.get("resumeUrl", ""),
        "resumeName": stored.get("resumeName", ""),
        "avatarUrl": stored.get("avatarUrl", ""),
        "bannerUrl": stored.get("bannerUrl", "./images/institute.jpg"),
        "headline": u.get("headline") or default_headline,
        "location": stored.get("location", "Kinathukadavu, Coimbatore, Tamil Nadu, India"),
        "institution": stored.get("institution", "Akshaya College of Engineering & Technology (Autonomous)"),
        "connections": metrics["connectionsCount"],
        "connectionsCount": metrics["connectionsCount"],
        "followers": metrics["followersCount"],
        "followersCount": metrics["followersCount"],
        "connectionsPreview": metrics["connectionsPreview"],
        "followersPreview": metrics["followersPreview"],
        "followingCount": metrics["followingCount"],
        "followingPreview": metrics["followingPreview"],
        "publicUrl": stored.get("publicUrl", f"acet.edu.in/in/{u['id']}"),
        "linkedinUrl": normalize_linkedin_url(stored.get("linkedinUrl", "https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/" if is_admin else "")),
        "language": stored.get("language", "English"),
        "featuredMentor": stored.get("featuredMentor") or DEFAULT_MENTOR_PROFILE["featuredMentor"],
        "dashboard": metrics["dashboard"],
        "about": stored.get("about") or (
            "Placement & Industry Cell representative connecting ACET engineers with 800+ top recruiters."
            if is_admin
            else f"{designation} in the Department of {branch} at Akshaya College of Engineering & Technology (TNEA 2763), mentoring engineering students in academics, research, and placement readiness."
            if is_staff
            else f"Engineering undergraduate in {branch} at Akshaya College of Engineering & Technology (TNEA 2763), focused on cloud architecture, software development, and placement readiness."
        ),
        "services": stored.get("services") or (
            ["Campus Recruitment", "Mock Interviews", "Career Mentoring", "Industry Training"]
            if is_admin
            else ["Academic Mentoring", "Project & Research Guidance", "Technical Training", "Placement Readiness"]
            if is_staff
            else ["Web Application Development", "Cloud & DevOps Basics", "Python Scripting"]
        ),
        "experience": stored.get("experience") or (
            [{
                "title": "Training & Placement Cell",
                "company": "Akshaya College of Engineering & Technology",
                "type": "Full-time",
                "period": "2024 - Present",
                "location": "Coimbatore, Tamil Nadu · On-site",
                "desc": "Coordinating campus recruitment drives (Zoho, TCS, Freshworks, Nvidia), pre-placement bootcamps, and career readiness programs.",
                "skills": ["Campus Hiring", "Career Strategy", "Technical Mentoring"]
            }]
            if is_admin
            else [{
                "title": designation or f"Faculty · Dept. of {branch}",
                "company": "Akshaya College of Engineering & Technology (Autonomous)",
                "type": "Full-time",
                "period": "Present",
                "location": "Coimbatore, Tamil Nadu · On-site",
                "desc": f"Teaching core {branch} courses, guiding student capstone projects, and supporting industry-aligned skill training.",
                "skills": ["Technical Mentoring", "Curriculum & Labs", "Research Guidance"]
            }]
            if is_staff
            else [{
                "title": f"{branch} Summer Intern",
                "company": "ACET Innovation & Cloud Lab",
                "type": "Internship",
                "period": "May 2026 - Jul 2026",
                "location": "Coimbatore, Tamil Nadu · On-site",
                "desc": "Completed hands-on internship building full-stack web services, containerized deployments with Docker, and automated CI workflows.",
                "skills": ["Git", "Docker", "REST APIs", "SQL"]
            }]
        ),
        "education": stored.get("education") or (
            [{
                "school": "Anna University / Akshaya College of Engineering & Technology",
                "degree": f"M.E. / Ph.D. ({branch})",
                "period": "Faculty Credentials",
                "grade": designation,
                "activities": f"Department of {branch} · Teaching, Research & Student Mentorship"
            }]
            if is_staff
            else [{
                "school": "Akshaya College of Engineering & Technology (An Autonomous Institution)",
                "degree": f"B.E. / B.Tech. {branch}",
                "period": "2023 – 2027",
                "grade": f"CGPA: {u.get('cgpa', 8.0)}",
                "activities": "ACET Coding & Cyber Club, Robotics & 3D Printing Lab, NSS"
            }]
        ),
        "certifications": stored.get("certifications") or [{
            "name": "Cloud & DevOps Foundations",
            "issuer": "ACET Centre for Excellence & NPTEL",
            "date": "2026",
            "credentialUrl": ""
        }],
        "skills": stored.get("skills") or ["Python", "Java", "SQL", "Docker", "Git", "Cloud Computing", "Linux"],
        "connectedApps": stored.get("connectedApps") or ["GitHub", "Docker Hub", "Google Cloud", "LinkedIn"]
    }


def sanitize_user(u):
    prof = u.get("profile") or {}
    return {
        "id": u["id"],
        "name": u["name"],
        "email": u["email"],
        "role": u["role"],
        "branch": u.get("branch", "CSE"),
        "designation": u.get("designation", ""),
        "employeeId": u.get("employeeId", ""),
        "phone": prof.get("phone", ""),
        "resumeUrl": prof.get("resumeUrl", ""),
        "resumeName": prof.get("resumeName", ""),
        "cgpa": float(u.get("cgpa") or 0),
        "headline": u.get("headline", "Akshaya College of Engineering & Technology · TNEA 2763"),
        "avatarUrl": prof.get("avatarUrl", ""),
        "bannerUrl": prof.get("bannerUrl", "./images/institute.jpg"),
        "linkedinUrl": normalize_linkedin_url(prof.get("linkedinUrl", "https://www.linkedin.com/school/akshaya-college-of-engineering-and-technology/" if u.get("role") == "admin" else "")),
        "connections": list(u.get("connections") or []),
        "following": list(u.get("following") or []),
        "incomingRequestIds": list(u.get("connectionRequests") or []),
    }


def build_network_payload(cur, db):
    users = db.get("users", [])
    users_by_id = {u["id"]: u for u in users}
    valid_ids = set(users_by_id.keys())
    apps = db.get("applications", [])

    if cur:
        uid = cur["id"]
        cur_raw = users_by_id.get(uid) or cur
        cur_conns = [cid for cid in dict.fromkeys(cur_raw.get("connections") or []) if cid in valid_ids and cid != uid]
        cur_conns_set = set(cur_conns)
        cur_following_set = {fid for fid in (cur_raw.get("following") or []) if fid in valid_ids and fid != uid}
        incoming_req_ids = [
            rid for rid in dict.fromkeys(cur_raw.get("connectionRequests") or cur_raw.get("incomingRequestIds") or [])
            if rid in valid_ids and rid != uid and rid not in cur_conns_set
        ]
        incoming_req_set = set(incoming_req_ids)
        sent_req_ids = [
            u["id"] for u in users
            if u["id"] != uid and u["id"] not in cur_conns_set and uid in (u.get("connectionRequests") or [])
        ]
        sent_req_set = set(sent_req_ids)
    else:
        cur_conns = []
        cur_conns_set = set()
        cur_following_set = set()
        incoming_req_ids = []
        incoming_req_set = set()
        sent_req_ids = []
        sent_req_set = set()

    def brief_member(u):
        prof = u.get("profile") or {}
        app_count = sum(1 for a in apps if a.get("userId") == u["id"] or a.get("email") == u["email"])
        metrics = compute_live_user_metrics(u, db)
        is_conn = u["id"] in cur_conns_set
        is_inc = u["id"] in incoming_req_set
        is_sent = u["id"] in sent_req_set
        conn_status = "connected" if is_conn else ("incoming" if is_inc else ("pending" if is_sent else "none"))
        return {
            "id": u["id"],
            "name": u["name"],
            "role": u["role"],
            "branch": u.get("branch", "CSE"),
            "designation": u.get("designation", ""),
            "employeeId": u.get("employeeId", ""),
            "cgpa": float(u.get("cgpa") or 0),
            "headline": u.get("headline", f"ACET {u.get('branch', 'CSE')}"),
            "avatarUrl": prof.get("avatarUrl", ""),
            "linkedinUrl": normalize_linkedin_url(prof.get("linkedinUrl", "")),
            "appliedCount": app_count,
            "connected": is_conn,
            "requestSent": is_sent,
            "requestReceived": is_inc,
            "connectionStatus": conn_status,
            "following": u["id"] in cur_following_set,
            "connectionsCount": metrics["connectionsCount"],
            "followersCount": metrics["followersCount"],
        }

    members = [brief_member(u) for u in users if not cur or u["id"] != cur["id"]]
    incoming_requests = [brief_member(users_by_id[rid]) for rid in incoming_req_ids if rid in users_by_id]
    sent_requests = [brief_member(users_by_id[sid]) for sid in sent_req_ids if sid in users_by_id]
    return {
        "users": members,
        "connectedIds": sorted(cur_conns_set),
        "followingIds": sorted(cur_following_set),
        "incomingRequestIds": incoming_req_ids,
        "sentRequestIds": sent_req_ids,
        "incomingRequests": incoming_requests,
        "sentRequests": sent_requests,
    }


def create_user_record(db, body, role="student"):
    name = str(body.get("name") or "").strip()
    email = str(body.get("email") or "").strip().lower()
    password = str(body.get("password") or "")
    branch = str(body.get("branch") or "CSE").strip().upper()
    designation = str(body.get("designation") or "").strip()[:80]
    employee_id = str(body.get("employeeId") or "").strip()[:40]
    linkedin_url = normalize_linkedin_url(body.get("linkedinUrl") or "")
    clean_role = role if role in ("admin", "staff", "student") else "student"
    cgpa = 0.0 if clean_role in ("staff", "admin") else max(0.0, min(10.0, float(body.get("cgpa") or 7.5)))

    if not name or not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        return 400, {"error": "Valid name and email are required."}
    if len(password) < 8:
        return 400, {"error": "Password must be at least 8 characters."}
    if any(u["email"].lower() == email for u in db.get("users", [])):
        return 409, {"error": "An account with this email already exists."}

    if clean_role == "admin":
        headline = f"{designation or 'Training & Placement Cell'} · Akshaya College of Engineering & Technology (Autonomous)"
    elif clean_role == "staff":
        headline = f"{designation or 'Faculty / Staff'} · Dept. of {branch} · Akshaya College of Engineering & Technology (Autonomous)"
    else:
        headline = f"B.E./B.Tech. {branch} · Akshaya College of Engineering & Technology"

    user = {
        "id": f"usr-{int(time.time() * 1000)}",
        "name": name,
        "email": email,
        "role": clean_role,
        "branch": branch,
        "designation": designation or ("Faculty / Staff" if clean_role == "staff" else ("Placement Officer" if clean_role == "admin" else "")),
        "employeeId": employee_id,
        "cgpa": cgpa,
        "headline": headline,
        "passwordHash": hash_password(password),
    }
    if linkedin_url:
        user["profile"] = {"linkedinUrl": linkedin_url}
    db.setdefault("users", []).append(user)
    write_db(db)
    return 201, user


def check_rate_limit(client_ip, bucket, max_hits, window_sec):
    now = time.time()
    key = f"{client_ip}:{bucket}"
    with RATE_LOCK:
        hits = [ts for ts in RATE_BUCKETS.get(key, []) if now - ts < window_sec]
        if len(hits) >= max_hits:
            RATE_BUCKETS[key] = hits
            return False
        hits.append(now)
        RATE_BUCKETS[key] = hits
        return True


def local_agent_reply(message, drives, agent=None, profile=None):
    q = message.lower()
    profile = profile or {}
    cgpa = float(profile.get("cgpa") or 0)
    branch = str(profile.get("branch") or "").strip().upper()
    header = f"[{agent['name']} · {agent['role']}]\n" if agent else ""

    if any(k in q for k in ("acet", "college", "tnea", "address", "contact", "naac", "nba", "department", "programme")):
        return (
            header
            + "Akshaya College of Engineering and Technology (ACET), Kinathukadavu, Coimbatore - 642109\n"
            "• Status: An Autonomous Institution (Estd. 2009) | TNEA Code: 2763\n"
            "• Accreditation: NAAC & NBA (CSE, ECE, Civil, Mechatronics) | AICTE | Anna University\n"
            "• Programmes: 9 UG & 2 Ph.D. | Placements: 800+ Companies · 5,000+ Offers · ₹18 LPA Highest\n"
            "• Contact: info@acetcbe.edu.in | 04259-242570 -74 | https://www.acetcbe.edu.in"
        )
    if any(k in q for k in ("drive", "company", "job", "upcoming")):
        lines = [
            f"• {d['company']} — {d['role']} ({d['package']}) | Min CGPA: {d['minCgpa']} | Date: {d['date']} | {d['status']}"
            for d in drives
        ]
        return header + "Currently listed drives:\n" + "\n".join(lines)
    if any(k in q for k in ("interview", "prep", "mock", "zoho", "freshworks", "tcs")) or (
        agent and agent.get("id") == "agt-interviewer"
    ):
        return (
            header
            + "Interview & Mock Prep Roadmap:\n"
            "1. Aptitude & SQL queries (Joins, Indexing, Normalization)\n"
            "2. Core CS: OOP, DBMS, OS, Networks & DSA\n"
            "3. Cloud & DevOps: Linux CLI, Git, Docker, REST APIs\n"
            "4. Walk through your flagship project architecture end-to-end."
        )
    if "cgpa" in q or "eligib" in q:
        m = re.search(r"(\d+(?:\.\d+)?)", q)
        check_cgpa = float(m.group(1)) if m else cgpa
        if check_cgpa > 0:
            ok = [
                d for d in drives
                if check_cgpa >= float(d.get("minCgpa", 0))
                and (not branch or branch in [b.upper() for b in d.get("branches", [])])
            ]
            if ok:
                return f"{header}With CGPA {check_cgpa}{f' ({branch})' if branch else ''}, you qualify for: " + ", ".join(
                    f"{d['company']} ({d['package']})" for d in ok
                )
            return f"{header}No current drives match CGPA {check_cgpa}{f' for {branch}' if branch else ''}."
        return header + 'Share your CGPA (e.g., "Eligible for 7.5 CGPA?").'
    return header + f"Ready to assist, {profile.get('name', 'ACET Member')}! Ask about ACET's {len(drives)} live drives, CGPA eligibility, mock interviews, or TNEA 2763."


class ACETHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'",
        )
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()

    def send_json(self, code, payload, extra_headers=None):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", 0))
        if length <= 0 or length > 12_582_912:
            return {}
        raw = self.rfile.read(length).decode("utf-8", errors="ignore")
        try:
            return json.loads(raw)
        except json.JSONDecodeError:
            return {}

    def resolve_session(self):
        token = None
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            token = auth[7:].strip()
        elif "Cookie" in self.headers:
            cookie = SimpleCookie()
            cookie.load(self.headers.get("Cookie", ""))
            if "acet_session" in cookie:
                token = cookie["acet_session"].value
        claims = verify_token(token)
        if not claims:
            return None, "missing_or_invalid"
        user = next((u for u in read_db().get("users", []) if u["id"] == claims["sub"]), None)
        if not user:
            return None, "missing_or_invalid"
        active_sid = str(user.get("activeSessionId") or "")
        token_sid = str(claims.get("sid") or "")
        if not active_sid or not token_sid or not hmac.compare_digest(active_sid, token_sid):
            return None, "replaced"
        return sanitize_user(user), None

    def get_current_user(self):
        user, _ = self.resolve_session()
        return user

    def require_auth(self):
        user, reason = self.resolve_session()
        if not user:
            clear_cookie = "acet_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
            if reason == "replaced":
                self.send_json(
                    401,
                    {
                        "error": "Signed out: this account is active on another device.",
                        "code": "SESSION_REPLACED",
                    },
                    {"Set-Cookie": clear_cookie},
                )
            else:
                self.send_json(401, {"error": "Authentication required. Please sign in."})
            return None
        return user

    def require_admin(self):
        user = self.require_auth()
        if not user:
            return None
        if user["role"] != "admin":
            self.send_json(403, {"error": "Placement Officer (admin) privileges required."})
            return None
        return user

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if path == "/health":
            return self.send_json(
                200,
                {
                    "status": "ok",
                    "aiMode": "gemini-live" if load_gemini_key() else "local-agent-ready",
                    "auth": "hmac-sha256",
                    "uptime": int(time.time() - START_TIME),
                },
            )
        if path == "/api/auth/me":
            user = self.require_auth()
            if user:
                self.send_json(200, {"user": user})
            return
        if path == "/api/drives":
            return self.send_json(200, read_db().get("drives", []))
        if path == "/api/applications":
            user = self.require_auth()
            if not user:
                return
            db = read_db()
            users_map = {u["id"]: u for u in db.get("users", [])}
            drives_map = {d["id"]: d for d in db.get("drives", [])}
            apps = db.get("applications", [])
            if user["role"] != "admin":
                apps = [a for a in apps if a.get("userId") == user["id"] or a.get("email") == user["email"]]
            enriched = []
            for a in apps:
                item = dict(a)
                drv = drives_map.get(item.get("driveId"), {})
                if not item.get("role"):
                    item["role"] = drv.get("role", "Campus Role")
                if not item.get("package"):
                    item["package"] = drv.get("package", "TBD")
                if not item.get("linkedinUrl"):
                    u_rec = users_map.get(item.get("userId"))
                    item["linkedinUrl"] = ((u_rec or {}).get("profile") or {}).get("linkedinUrl", "") or user.get("linkedinUrl", "")
                if not item.get("phone"):
                    u_rec = users_map.get(item.get("userId"))
                    item["phone"] = ((u_rec or {}).get("profile") or {}).get("phone", "")
                if not item.get("resumeUrl"):
                    u_rec = users_map.get(item.get("userId"))
                    item["resumeUrl"] = ((u_rec or {}).get("profile") or {}).get("resumeUrl", "")
                    item["resumeName"] = ((u_rec or {}).get("profile") or {}).get("resumeName", "")
                enriched.append(item)
            return self.send_json(200, enriched)
        if path == "/api/network":
            cur = self.get_current_user()
            db = read_db()
            return self.send_json(200, build_network_payload(cur, db))
        if path == "/api/posts":
            db = read_db()
            users_list = db.get("users", [])
            users_by_id = {u["id"]: u for u in users_list}
            users_by_name = {u["name"].strip().lower(): u for u in users_list if u.get("name")}
            posts_out = []
            for p in db.get("posts", []):
                item = dict(p)
                owner = users_by_id.get(item.get("ownerId")) or users_by_name.get(str(item.get("author") or "").strip().lower())
                if owner:
                    item["ownerId"] = owner["id"]
                    if not item.get("avatarUrl"):
                        item["avatarUrl"] = (owner.get("profile") or {}).get("avatarUrl", "")
                posts_out.append(item)
            return self.send_json(200, posts_out)
        if path == "/api/posts/deleted":
            user = self.require_auth()
            if not user:
                return
            db = read_db()
            umap = {u["id"]: (u.get("profile") or {}).get("avatarUrl", "") for u in db.get("users", [])}
            deleted = db.get("deletedPosts", [])
            if user["role"] != "admin":
                deleted = [p for p in deleted if p.get("ownerId") == user["id"] or p.get("author") == user["name"]]
            out = []
            for p in deleted:
                item = dict(p)
                if not item.get("avatarUrl") and item.get("ownerId") in umap:
                    item["avatarUrl"] = umap.get(item["ownerId"], "")
                out.append(item)
            return self.send_json(200, out)
        if path == "/api/agents":
            return self.send_json(200, read_db().get("agents", []))
        if path == "/api/users":
            user = self.require_admin()
            if user:
                self.send_json(200, [sanitize_user(u) for u in read_db().get("users", [])])
            return
        if path == "/api/profile":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            view = qs.get("view", [""])[0]
            target_uid = qs.get("userId", [""])[0]
            user = self.get_current_user()
            db = read_db()
            if target_uid:
                target_u = next((u for u in db.get("users", []) if u["id"] == target_uid), None)
                if not target_u:
                    return self.send_json(404, {"error": "User profile not found."})
                is_self = bool(user and user["id"] == target_u["id"])
                if user and not is_self and view != "mentor":
                    t_prof = target_u.setdefault("profile", {})
                    t_dash = t_prof.setdefault("dashboard", {})
                    viewers = list(t_dash.get("recentViewers") or [])
                    viewer_id = user["id"] if user else "guest"
                    now_iso = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
                    now_ts = int(time.time())
                    last_ts = int(t_dash.get("_lastViewerTs", {}).get(viewer_id, 0)) if isinstance(t_dash.get("_lastViewerTs"), dict) else 0
                    if now_ts - last_ts >= 60:
                        t_dash["profileViews"] = int(t_dash.get("profileViews") or 0) + 1
                        viewer_entry = {
                            "id": user["id"] if user else "",
                            "name": user["name"] if user else "ACET Visitor / Recruiter",
                            "role": user.get("role", "student") if user else "visitor",
                            "headline": user.get("headline", "") if user else "External Profile Visit",
                            "avatarUrl": user.get("avatarUrl", "") if user else "",
                            "viewedAt": now_iso,
                        }
                        viewers = [v for v in viewers if not (viewer_entry["id"] and v.get("id") == viewer_entry["id"])]
                        viewers.insert(0, viewer_entry)
                        t_dash["recentViewers"] = viewers[:12]
                        ts_map = dict(t_dash.get("_lastViewerTs") or {}) if isinstance(t_dash.get("_lastViewerTs"), dict) else {}
                        ts_map[viewer_id] = now_ts
                        t_dash["_lastViewerTs"] = ts_map
                        write_db(db)
                user_mentor = get_user_mentor_profile(target_u, db)
                if view == "mentor":
                    m_prof = dict(user_mentor)
                    if not is_self:
                        m_prof.pop("dashboard", None)
                        m_prof["email"] = ""
                    return self.send_json(200, {
                        "profile": m_prof,
                        "editable": is_self,
                        "isOtherUser": not is_self,
                        "mentorName": m_prof["name"],
                        "mentorLinkedinUrl": m_prof.get("linkedinUrl", ""),
                        "mentorSummary": m_prof
                    })
                prof = build_user_profile(target_u, db)
                if not is_self:
                    prof.pop("dashboard", None)
                    prof["email"] = ""
                return self.send_json(200, {
                    "profile": prof,
                    "editable": is_self,
                    "isOtherUser": not is_self,
                    "mentorName": user_mentor["name"],
                    "mentorLinkedinUrl": user_mentor.get("linkedinUrl", ""),
                    "mentorSummary": user_mentor
                })
            if user:
                raw_u = next((u for u in db.get("users", []) if u["id"] == user["id"]), None)
                if raw_u:
                    user_mentor = get_user_mentor_profile(raw_u, db)
                    if view == "mentor":
                        return self.send_json(200, {
                            "profile": user_mentor,
                            "editable": True,
                            "isOtherUser": False,
                            "mentorName": user_mentor["name"],
                            "mentorLinkedinUrl": user_mentor.get("linkedinUrl", ""),
                            "mentorSummary": user_mentor
                        })
                    return self.send_json(200, {
                        "profile": build_user_profile(raw_u, db),
                        "editable": True,
                        "isOtherUser": False,
                        "mentorName": user_mentor["name"],
                        "mentorLinkedinUrl": user_mentor.get("linkedinUrl", ""),
                        "mentorSummary": user_mentor
                    })
            mentor_prof = get_mentor_profile(db)
            return self.send_json(200, {
                "profile": mentor_prof,
                "editable": False,
                "isOtherUser": False,
                "mentorName": mentor_prof["name"],
                "mentorLinkedinUrl": mentor_prof.get("linkedinUrl", ""),
                "mentorSummary": mentor_prof
            })

        if path == "/api/search":
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get("q", [""])[0].strip().lower()
            cur = self.get_current_user()
            db = read_db()
            drives = [d for d in db.get("drives", []) if not q or q in (d.get("company", "") + " " + d.get("role", "") + " " + d.get("location", "") + " " + " ".join(d.get("branches", []))).lower()]
            posts = [p for p in db.get("posts", []) if not q or q in (p.get("author", "") + " " + p.get("text", "") + " " + p.get("category", "") + " " + (p.get("project") or {}).get("title", "")).lower()]
            agents = [a for a in db.get("agents", []) if not q or q in (a.get("name", "") + " " + a.get("role", "") + " " + a.get("focus", "")).lower()]
            users = []
            matched_search = False
            for u in db.get("users", []):
                text_blob = (u.get("name", "") + " " + u.get("branch", "") + " " + u.get("role", "") + " " + u.get("designation", "") + " " + u.get("headline", "")).lower()
                if not q or q in text_blob:
                    prof = u.get("profile") or {}
                    users.append({
                        "id": u["id"],
                        "name": u["name"],
                        "role": u["role"],
                        "branch": u.get("branch", "CSE"),
                        "headline": u.get("headline", ""),
                        "linkedinUrl": prof.get("linkedinUrl", ""),
                    })
                    if q and len(q) >= 2:
                        u_prof = u.setdefault("profile", {})
                        u_dash = u_prof.setdefault("dashboard", {})
                        u_dash["searchAppearances"] = int(u_dash.get("searchAppearances") or 0) + 1
                        matched_search = True
            if matched_search:
                write_db(db)
            apps = []
            if cur:
                all_apps = db.get("applications", [])
                if cur["role"] != "admin":
                    all_apps = [a for a in all_apps if a.get("userId") == cur["id"] or a.get("email") == cur["email"]]
                for a in all_apps:
                    if not q or q in (a.get("company", "") + " " + a.get("role", "") + " " + a.get("name", "") + " " + a.get("branch", "") + " " + a.get("status", "")).lower():
                        apps.append(a)
            return self.send_json(200, {"query": q, "drives": drives, "posts": posts, "agents": agents, "users": users, "applications": apps})
        if path == "/api/inquiries":
            user = self.require_admin()
            if user:
                self.send_json(200, read_db().get("inquiries", []))
            return
        super().do_GET()

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        ip = self.client_address[0]
        if path.startswith("/api/auth"):
            if not check_rate_limit(ip, "auth", 25, 300):
                return self.send_json(429, {"error": "Too many auth requests. Try again shortly."})
        elif path.startswith("/api"):
            if not check_rate_limit(ip, "api", 120, 60):
                return self.send_json(429, {"error": "Rate limit exceeded."})

        body = self.read_json_body()
        db = read_db()

        if path == "/api/auth/register":
            req_role = "staff" if str(body.get("role") or "").strip().lower() == "staff" else "student"
            status, result = create_user_record(db, body, role=req_role)
            if status != 201:
                return self.send_json(status, result)
            token, cookie, _ = issue_device_session(db, result, self.headers.get("User-Agent"))
            return self.send_json(201, {"user": sanitize_user(result), "token": token}, {"Set-Cookie": cookie})

        if path == "/api/auth/login":
            email = str(body.get("email") or "").strip().lower()
            password = str(body.get("password") or "")
            user = next((u for u in db.get("users", []) if u["email"].lower() == email), None)
            if not user or not verify_password(password, user.get("passwordHash")):
                return self.send_json(401, {"error": "Invalid email or password."})
            token, cookie, replaced = issue_device_session(db, user, self.headers.get("User-Agent"))
            return self.send_json(
                200,
                {"user": sanitize_user(user), "token": token, "replacedOtherDevice": replaced},
                {"Set-Cookie": cookie},
            )

        if path == "/api/auth/logout":
            cur = self.get_current_user()
            if cur:
                u_rec = next((u for u in db.get("users", []) if u["id"] == cur["id"]), None)
                if u_rec:
                    u_rec["activeSessionId"] = ""
                    write_db(db)
            return self.send_json(200, {"ok": True}, {"Set-Cookie": "acet_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"})

        if path == "/api/eligibility":
            cgpa = float(body.get("cgpa") or 0)
            branch = str(body.get("branch") or "").strip().upper()
            matches = [
                d for d in db.get("drives", [])
                if cgpa >= float(d.get("minCgpa", 0))
                and (not branch or branch in [b.upper() for b in d.get("branches", [])])
            ]
            return self.send_json(200, {"cgpa": cgpa, "branch": branch, "eligibleCount": len(matches), "drives": matches})

        if path == "/api/analytics/search":
            matched_ids = [str(x).strip() for x in (body.get("matchedUserIds") or []) if str(x).strip()][:20]
            updated = 0
            for u in db.get("users", []):
                if u["id"] in matched_ids:
                    u_prof = u.setdefault("profile", {})
                    u_dash = u_prof.setdefault("dashboard", {})
                    u_dash["searchAppearances"] = int(u_dash.get("searchAppearances") or 0) + 1
                    updated += 1
            if updated:
                write_db(db)
            return self.send_json(200, {"recorded": updated})

        if path == "/api/search":
            q = (urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get("q", [""])[0] or str(body.get("q") or "")).strip().lower()
            cur = self.get_current_user()
            db = read_db()
            drives = [d for d in db.get("drives", []) if not q or q in (d.get("company", "") + " " + d.get("role", "") + " " + d.get("location", "") + " " + " ".join(d.get("branches", []))).lower()]
            posts = [p for p in db.get("posts", []) if not q or q in (p.get("author", "") + " " + p.get("text", "") + " " + p.get("category", "") + " " + (p.get("project") or {}).get("title", "")).lower()]
            agents = [a for a in db.get("agents", []) if not q or q in (a.get("name", "") + " " + a.get("role", "") + " " + a.get("focus", "")).lower()]
            users = []
            matched_search = False
            for u in db.get("users", []):
                text_blob = (u.get("name", "") + " " + u.get("branch", "") + " " + u.get("role", "") + " " + u.get("designation", "") + " " + u.get("headline", "")).lower()
                if not q or q in text_blob:
                    prof = u.get("profile") or {}
                    users.append({
                        "id": u["id"],
                        "name": u["name"],
                        "role": u["role"],
                        "branch": u.get("branch", "CSE"),
                        "headline": u.get("headline", ""),
                        "linkedinUrl": prof.get("linkedinUrl", ""),
                    })
                    if q and len(q) >= 2:
                        u_prof = u.setdefault("profile", {})
                        u_dash = u_prof.setdefault("dashboard", {})
                        u_dash["searchAppearances"] = int(u_dash.get("searchAppearances") or 0) + 1
                        matched_search = True
            if matched_search:
                write_db(db)
            apps = []
            if cur:
                all_apps = db.get("applications", [])
                if cur["role"] != "admin":
                    all_apps = [a for a in all_apps if a.get("userId") == cur["id"] or a.get("email") == cur["email"]]
                for a in all_apps:
                    if not q or q in (a.get("company", "") + " " + a.get("role", "") + " " + a.get("name", "") + " " + a.get("branch", "") + " " + a.get("status", "")).lower():
                        apps.append(a)
            return self.send_json(200, {"query": q, "drives": drives, "posts": posts, "agents": agents, "users": users, "applications": apps})
        if path == "/api/inquiries":
            name = str(body.get("name") or "").strip()
            email = str(body.get("email") or "").strip().lower()
            phone = str(body.get("phone") or "").strip()
            subject = str(body.get("subject") or "Admissions / Placement Inquiry").strip()
            if not name or not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
                return self.send_json(400, {"error": "Valid name and email are required."})
            entry = {
                "id": f"inq-{int(time.time() * 1000)}",
                "name": name,
                "email": email,
                "phone": phone,
                "subject": subject,
                "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            }
            db.setdefault("inquiries", []).insert(0, entry)
            write_db(db)
            return self.send_json(201, {"message": "Thank you! ACET Admissions & Placement team will contact you shortly.", "inquiry": entry})

        if path == "/api/chat":
            auth_user = self.get_current_user()
            msg = str(body.get("message") or "").strip()
            if not msg:
                return self.send_json(400, {"error": "message is required."})
            drives = db.get("drives", [])
            agents = db.get("agents", [])
            agent = next((a for a in agents if a["id"] == body.get("agentId")), agents[0] if agents else None)
            profile = body.get("studentProfile") or auth_user or {"name": "Visitor", "branch": "", "cgpa": 0}
            api_key = str(body.get("apiKey") or load_gemini_key()).strip()

            if api_key:
                try:
                    sys_prompt = agent["systemPrompt"] if agent else "You are the ACET Placement & Career AI Agent."
                    ctx = f"{sys_prompt}\nUser: {json.dumps(auth_user or {'role': 'guest'})}\nProfile: {json.dumps(profile)}\nDrives: {json.dumps(drives)}\nQuestion: {msg}"
                    req = urllib.request.Request(
                        f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={urllib.parse.quote(api_key)}",
                        data=json.dumps({"contents": [{"parts": [{"text": ctx}]}]}).encode("utf-8"),
                        headers={"Content-Type": "application/json"},
                        method="POST",
                    )
                    with urllib.request.urlopen(req, timeout=15) as resp:
                        data = json.loads(resp.read().decode("utf-8"))
                    reply = data["candidates"][0]["content"]["parts"][0]["text"]
                    return self.send_json(
                        200,
                        {"mode": "gemini-live", "agentName": agent["name"] if agent else "Gemini Agent", "reply": reply},
                    )
                except Exception:
                    pass

            return self.send_json(
                200,
                {
                    "mode": "local-agent",
                    "agentName": agent["name"] if agent else "ACET AI Agent",
                    "reply": local_agent_reply(msg, drives, agent, profile),
                },
            )

        # Protected Routes
        user = self.require_auth()
        if not user:
            return

        if path == "/api/users":
            if user["role"] != "admin":
                return self.send_json(403, {"error": "Placement Officer (admin) privileges required."})
            requested_role = str(body.get("role") or "student").strip().lower()
            status, result = create_user_record(db, body, role=requested_role)
            if status != 201:
                return self.send_json(status, result)
            return self.send_json(201, {"message": "User account created successfully.", "user": sanitize_user(result)})

        m_reset = re.match(r"^/api/users/([^/]+)/reset-password$", path)
        if m_reset:
            if user["role"] != "admin":
                return self.send_json(403, {"error": "Placement Officer (admin) privileges required."})
            uid = m_reset.group(1)
            new_pw = str(body.get("newPassword") or "")
            if len(new_pw) < 8:
                return self.send_json(400, {"error": "New password must be at least 8 characters."})
            target = next((u for u in db.get("users", []) if u["id"] == uid), None)
            if not target:
                return self.send_json(404, {"error": "User account not found."})
            target["passwordHash"] = hash_password(new_pw)
            if target["id"] == user["id"]:
                token, cookie, _ = issue_device_session(db, target, self.headers.get("User-Agent"))
                return self.send_json(
                    200,
                    {"message": f"Password reset for {target['name']} ({target['email']}).", "user": sanitize_user(target), "token": token},
                    {"Set-Cookie": cookie},
                )
            target["activeSessionId"] = ""
            write_db(db)
            return self.send_json(200, {"message": f"Password reset for {target['name']} ({target['email']}).", "user": sanitize_user(target)})

        if path == "/api/network/connect":
            target_id = str(body.get("targetUserId") or "").strip()
            action = str(body.get("action") or "").strip().lower()
            if not target_id or target_id == user["id"]:
                return self.send_json(400, {"error": "Valid application user ID required."})
            target = next((u for u in db.get("users", []) if u["id"] == target_id), None)
            if not target:
                return self.send_json(404, {"error": "Application user not found."})
            u_rec = next((u for u in db.get("users", []) if u["id"] == user["id"]), None)
            valid_ids = {u["id"] for u in db.get("users", [])}
            u_conns = [cid for cid in dict.fromkeys(u_rec.get("connections") or []) if cid in valid_ids and cid != user["id"]]
            t_conns = [cid for cid in dict.fromkeys(target.get("connections") or []) if cid in valid_ids and cid != target_id]
            u_reqs = [rid for rid in dict.fromkeys(u_rec.get("connectionRequests") or []) if rid in valid_ids and rid != user["id"]]
            t_reqs = [rid for rid in dict.fromkeys(target.get("connectionRequests") or []) if rid in valid_ids and rid != target_id]

            already_connected = target_id in u_conns
            outgoing_pending = user["id"] in t_reqs
            incoming_pending = target_id in u_reqs

            if already_connected or action == "disconnect":
                u_conns = [cid for cid in u_conns if cid != target_id]
                t_conns = [cid for cid in t_conns if cid != user["id"]]
                u_reqs = [rid for rid in u_reqs if rid != target_id]
                t_reqs = [rid for rid in t_reqs if rid != user["id"]]
                status = "none"
                connected = False
            elif outgoing_pending:
                if action == "connect":
                    status = "pending"
                    connected = False
                else:
                    t_reqs = [rid for rid in t_reqs if rid != user["id"]]
                    status = "none"
                    connected = False
            elif incoming_pending and action != "withdraw":
                u_reqs = [rid for rid in u_reqs if rid != target_id]
                t_reqs = [rid for rid in t_reqs if rid != user["id"]]
                if target_id not in u_conns:
                    u_conns.append(target_id)
                if user["id"] not in t_conns:
                    t_conns.append(user["id"])
                status = "connected"
                connected = True
            else:
                if action in ("withdraw", "ignore"):
                    status = "none"
                    connected = False
                else:
                    if user["id"] not in t_reqs:
                        t_reqs.append(user["id"])
                    status = "pending"
                    connected = False

            u_rec["connections"] = u_conns
            target["connections"] = t_conns
            u_rec["connectionRequests"] = u_reqs
            target["connectionRequests"] = t_reqs
            write_db(db)
            target_metrics = compute_live_user_metrics(target, db)
            self_metrics = compute_live_user_metrics(u_rec, db)
            payload = build_network_payload(u_rec, db)
            payload.update({
                "status": status,
                "connected": connected,
                "requestSent": status == "pending",
                "requestReceived": status == "incoming",
                "connectionsCount": self_metrics["connectionsCount"],
                "targetConnectionsCount": target_metrics["connectionsCount"],
                "targetFollowersCount": target_metrics["followersCount"],
            })
            return self.send_json(200, payload)

        if path == "/api/network/requests/respond":
            target_id = str(body.get("targetUserId") or "").strip()
            decision = str(body.get("decision") or "").strip().lower()
            if not target_id or target_id == user["id"]:
                return self.send_json(400, {"error": "Valid application user ID required."})
            target = next((u for u in db.get("users", []) if u["id"] == target_id), None)
            if not target:
                return self.send_json(404, {"error": "Application user not found."})
            u_rec = next((u for u in db.get("users", []) if u["id"] == user["id"]), None)
            valid_ids = {u["id"] for u in db.get("users", [])}
            u_conns = [cid for cid in dict.fromkeys(u_rec.get("connections") or []) if cid in valid_ids and cid != user["id"]]
            t_conns = [cid for cid in dict.fromkeys(target.get("connections") or []) if cid in valid_ids and cid != target_id]
            u_reqs = [rid for rid in dict.fromkeys(u_rec.get("connectionRequests") or []) if rid in valid_ids and rid != user["id"]]
            t_reqs = [rid for rid in dict.fromkeys(target.get("connectionRequests") or []) if rid in valid_ids and rid != target_id]

            if decision == "accept":
                if target_id not in u_reqs and target_id not in u_conns:
                    return self.send_json(404, {"error": "No pending connection request from this user."})
                u_reqs = [rid for rid in u_reqs if rid != target_id]
                t_reqs = [rid for rid in t_reqs if rid != user["id"]]
                if target_id not in u_conns:
                    u_conns.append(target_id)
                if user["id"] not in t_conns:
                    t_conns.append(user["id"])
                status = "connected"
                connected = True
            elif decision in ("ignore", "decline", "reject"):
                u_reqs = [rid for rid in u_reqs if rid != target_id]
                status = "none"
                connected = False
            elif decision == "withdraw":
                t_reqs = [rid for rid in t_reqs if rid != user["id"]]
                status = "none"
                connected = False
            else:
                return self.send_json(400, {"error": "Decision must be accept, ignore, or withdraw."})

            u_rec["connections"] = u_conns
            target["connections"] = t_conns
            u_rec["connectionRequests"] = u_reqs
            target["connectionRequests"] = t_reqs
            write_db(db)
            target_metrics = compute_live_user_metrics(target, db)
            self_metrics = compute_live_user_metrics(u_rec, db)
            payload = build_network_payload(u_rec, db)
            payload.update({
                "decision": decision,
                "status": status,
                "connected": connected,
                "connectionsCount": self_metrics["connectionsCount"],
                "targetConnectionsCount": target_metrics["connectionsCount"],
                "targetFollowersCount": target_metrics["followersCount"],
            })
            return self.send_json(200, payload)

        if path == "/api/network/follow":
            target_id = str(body.get("targetUserId") or "").strip()
            if not target_id or target_id == user["id"]:
                return self.send_json(400, {"error": "Valid application user ID required."})
            target = next((u for u in db.get("users", []) if u["id"] == target_id), None)
            if not target:
                return self.send_json(404, {"error": "Application user not found."})
            u_rec = next((u for u in db.get("users", []) if u["id"] == user["id"]), None)
            fols = [fid for fid in (u_rec.get("following") or []) if any(u["id"] == fid for u in db.get("users", []))]
            if target_id in fols:
                fols = [fid for fid in fols if fid != target_id]
                following = False
            else:
                fols.append(target_id)
                following = True
            u_rec["following"] = fols
            write_db(db)
            target_metrics = compute_live_user_metrics(target, db)
            return self.send_json(200, {
                "following": following,
                "followingIds": fols,
                "targetFollowersCount": target_metrics["followersCount"],
            })

        if path == "/api/drives":
            if user["role"] != "admin":
                return self.send_json(403, {"error": "Placement Officer (admin) privileges required."})
            if not body.get("company") or not body.get("role") or not body.get("date"):
                return self.send_json(400, {"error": "company, role, and date are required."})
            branches = body.get("branches", "CSE,IT")
            if isinstance(branches, str):
                branches = [s.strip().upper() for s in branches.split(",") if s.strip()]
            raw_logo = str(body.get("logoUrl") or "").strip()
            safe_logo = raw_logo if raw_logo.startswith(("/uploads/", "./images/", "https://", "http://")) else ""
            drive = {
                "id": f"drv-{int(time.time() * 1000)}",
                "company": str(body["company"]).strip(),
                "role": str(body["role"]).strip(),
                "package": str(body.get("package") or "TBD").strip(),
                "minCgpa": max(0.0, min(10.0, float(body.get("minCgpa") or 6.0))),
                "branches": branches,
                "date": str(body["date"]).strip(),
                "location": str(body.get("location") or "Coimbatore / Hybrid").strip(),
                "status": str(body.get("status") or "Open").strip(),
                "rounds": str(body.get("rounds") or "Written Test -> Technical -> HR").strip(),
                "logoUrl": safe_logo,
            }
            db.setdefault("drives", []).insert(0, drive)
            write_db(db)
            return self.send_json(201, drive)

        if path == "/api/apply":
            drive_id = body.get("driveId")
            name = str(body.get("name") or "").strip()
            email = str(body.get("email") or "").strip().lower()
            if not drive_id or not name or not email:
                return self.send_json(400, {"error": "driveId, name, and email are required."})
            drive = next((d for d in db.get("drives", []) if d["id"] == drive_id), None)
            if not drive:
                return self.send_json(404, {"error": "Drive not found."})
            li_url = str(body.get("linkedinUrl") or user.get("linkedinUrl") or "").strip()
            if li_url and not li_url.startswith(("https://", "http://")):
                li_url = ""
            phone = str(body.get("phone") or user.get("phone") or "").strip()[:30]
            if not phone:
                return self.send_json(400, {"error": "Contact number is required."})
            res_url = str(body.get("resumeUrl") or user.get("resumeUrl") or "").strip()
            if res_url and not (res_url.startswith("/uploads/") or res_url.startswith(("https://", "http://"))):
                res_url = ""
            res_name = str(body.get("resumeName") or user.get("resumeName") or "").strip()[:120]
            entry = {
                "id": f"app-{int(time.time() * 1000)}",
                "driveId": drive_id,
                "company": drive["company"],
                "role": drive.get("role", ""),
                "package": drive.get("package", ""),
                "userId": user["id"],
                "name": name,
                "email": email,
                "phone": phone,
                "branch": str(body.get("branch") or user.get("branch") or "").upper(),
                "cgpa": max(0.0, min(10.0, float(body.get("cgpa") or user.get("cgpa") or 0))),
                "linkedinUrl": li_url,
                "resumeUrl": res_url,
                "resumeName": res_name,
                "status": "Submitted",
                "submittedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            }
            db.setdefault("applications", []).append(entry)
            u_rec = next((u for u in db.get("users", []) if u["id"] == user["id"]), None)
            if u_rec:
                up = u_rec.setdefault("profile", {})
                if not up.get("phone"):
                    up["phone"] = phone
                if res_url:
                    up["resumeUrl"] = res_url
                    up["resumeName"] = res_name
            write_db(db)
            return self.send_json(
                201,
                {
                    "message": "Application submitted with contact number, resume & LinkedIn linked.",
                    "application": entry,
                    "links": {"linkedinUrl": li_url, "resumeUrl": res_url, "applicationsPage": "/#/drives", "profilePage": "/#/profile"},
                },
            )

        if path == "/api/upload":
            raw_kind = str(body.get("kind") or "").lower()
            kind = raw_kind if raw_kind in ("project", "resume", "video", "document", "drive_logo") else "image"
            if kind == "drive_logo" and user.get("role") != "admin":
                return self.send_json(403, {"error": "Placement Officer (admin) privileges required to upload drive logos."})
            orig_name = Path(str(body.get("filename") or "file")).name
            ext = Path(orig_name).suffix.lower()
            if kind in ("image", "drive_logo"):
                allowed = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
            elif kind == "video":
                allowed = {".mp4", ".webm", ".mov", ".m4v", ".ogg"}
            elif kind == "document":
                allowed = {".pdf", ".doc", ".docx", ".ppt", ".pptx", ".xls", ".xlsx", ".txt", ".md", ".csv"}
            elif kind == "resume":
                allowed = {".pdf", ".doc", ".docx", ".txt", ".rtf"}
            else:
                allowed = {".pdf", ".zip", ".rar", ".pptx", ".ppt", ".docx", ".doc", ".txt", ".md", ".csv", ".json", ".py", ".js", ".html", ".css"}
            if ext not in allowed:
                return self.send_json(400, {"error": f"Unsupported {kind} file type ({ext or 'none'})."})
            raw_b64 = str(body.get("dataBase64") or "")
            if "," in raw_b64 and raw_b64.startswith("data:"):
                raw_b64 = raw_b64.split(",", 1)[1]
            try:
                file_bytes = base64.b64decode(raw_b64, validate=True)
            except Exception:
                return self.send_json(400, {"error": "Invalid base64 upload payload."})
            if not file_bytes or len(file_bytes) > 16 * 1024 * 1024:
                return self.send_json(400, {"error": "File must be non-empty and under 16 MB."})
            uploads_dir = PUBLIC_DIR / "uploads"
            uploads_dir.mkdir(parents=True, exist_ok=True)
            safe_name = f"{kind}-{int(time.time() * 1000)}-{secrets.token_hex(4)}{ext}"
            (uploads_dir / safe_name).write_bytes(file_bytes)
            return self.send_json(
                201,
                {
                    "url": f"/uploads/{safe_name}",
                    "filename": re.sub(r"[^A-Za-z0-9._-]", "_", orig_name),
                    "size": len(file_bytes),
                    "kind": kind,
                },
            )

        if path == "/api/posts":
            text = str(body.get("text") or "").strip()
            if not text:
                return self.send_json(400, {"error": "text is required."})
            raw_proj = body.get("project")
            project = None
            if isinstance(raw_proj, dict) and str(raw_proj.get("title") or "").strip():
                def safe_url(u, allow_upload=False):
                    s = str(u or "").strip()
                    if s.startswith("https://") or s.startswith("http://"):
                        return s
                    if allow_upload and s.startswith("/uploads/"):
                        return s
                    return ""
                project = {
                    "title": str(raw_proj.get("title") or "").strip()[:120],
                    "techStack": [t.strip() for t in str(raw_proj.get("techStack") or "").split(",") if t.strip()][:10],
                    "repoUrl": safe_url(raw_proj.get("repoUrl")),
                    "liveUrl": safe_url(raw_proj.get("liveUrl")),
                    "fileUrl": safe_url(raw_proj.get("fileUrl"), allow_upload=True),
                    "fileName": str(raw_proj.get("fileName") or "").strip()[:120],
                    "fileSize": int(raw_proj.get("fileSize") or 0),
                }
            post = {
                "id": f"post-{int(time.time() * 1000)}",
                "ownerId": user["id"],
                "author": user["name"],
                "headline": user["headline"],
                "category": str(body.get("category") or "Updates").strip(),
                "time": str(body.get("scheduleLabel") or "").strip() or "Just now",
                "text": text,
                "image": str(body.get("image") or "").strip(),
                "likes": 0,
                "impressions": 0,
                "comments": [],
            }
            if isinstance(body.get("video"), dict) and str(body["video"].get("url") or "").startswith("/uploads/"):
                post["video"] = {
                    "url": body["video"]["url"],
                    "name": str(body["video"].get("name") or "Video")[:120],
                    "size": int(body["video"].get("size") or 0),
                }
            if isinstance(body.get("document"), dict) and str(body["document"].get("url") or "").startswith("/uploads/"):
                post["document"] = {
                    "url": body["document"]["url"],
                    "name": str(body["document"].get("name") or "Document")[:120],
                    "size": int(body["document"].get("size") or 0),
                }
            if isinstance(body.get("celebration"), dict) and str(body["celebration"].get("label") or "").strip():
                post["celebration"] = {"label": str(body["celebration"]["label"]).strip()[:80]}
            if isinstance(body.get("poll"), dict) and str(body["poll"].get("question") or "").strip():
                opts = [
                    {"label": str(o.get("label") if isinstance(o, dict) else o).strip()[:80], "votes": 0}
                    for o in (body["poll"].get("options") or [])
                    if str(o.get("label") if isinstance(o, dict) else o).strip()
                ][:4]
                if len(opts) >= 2:
                    post["poll"] = {"question": str(body["poll"]["question"]).strip()[:140], "options": opts}
            if project:
                post["project"] = project
            db.setdefault("posts", []).insert(0, post)
            write_db(db)
            return self.send_json(201, post)

        m_restore = re.match(r"^/api/posts/([^/]+)/restore$", path)
        if m_restore:
            pid = m_restore.group(1)
            deleted = db.get("deletedPosts", [])
            target = next((p for p in deleted if p["id"] == pid), None)
            if not target:
                return self.send_json(404, {"error": "Removed post not found in Trash."})
            if user["role"] != "admin" and target.get("ownerId") != user["id"] and target.get("author") != user["name"]:
                return self.send_json(403, {"error": "You can only recover your own posts."})
            db["deletedPosts"] = [p for p in deleted if p["id"] != pid]
            restored = {k: v for k, v in target.items() if k not in ("deletedAt", "deletedBy", "deletedById")}
            restored["recoveredAt"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            db.setdefault("posts", []).insert(0, restored)
            write_db(db)
            return self.send_json(200, {"restored": restored})

        m_vote = re.match(r"^/api/posts/([^/]+)/vote$", path)
        if m_vote:
            pid = m_vote.group(1)
            opt_idx = int(body.get("optionIndex") if body.get("optionIndex") is not None else -1)
            post = next((p for p in db.get("posts", []) if p["id"] == pid), None)
            if not post or not isinstance(post.get("poll"), dict):
                return self.send_json(404, {"error": "Post poll not found."})
            opts = post["poll"].get("options") or []
            if opt_idx < 0 or opt_idx >= len(opts):
                return self.send_json(400, {"error": "Invalid poll option."})
            opts[opt_idx]["votes"] = int(opts[opt_idx].get("votes") or 0) + 1
            write_db(db)
            return self.send_json(200, post)

        m_like = re.match(r"^/api/posts/([^/]+)/like$", path)
        if m_like:
            pid = m_like.group(1)
            post = next((p for p in db.get("posts", []) if p["id"] == pid), None)
            if not post:
                return self.send_json(404, {"error": "Post not found."})
            liked_by = list(post.get("likedBy") or [])
            uid = user["id"]
            if uid in liked_by:
                liked_by = [x for x in liked_by if x != uid]
                post["likes"] = max(0, int(post.get("likes") or 0) - 1)
            else:
                liked_by.append(uid)
                post["likes"] = int(post.get("likes") or 0) + 1
            post["likedBy"] = liked_by
            write_db(db)
            return self.send_json(200, post)

        m_comm = re.match(r"^/api/posts/([^/]+)/comment$", path)
        if m_comm:
            pid = m_comm.group(1)
            text = str(body.get("text") or "").strip()
            if not text:
                return self.send_json(400, {"error": "comment text is required."})
            post = next((p for p in db.get("posts", []) if p["id"] == pid), None)
            if not post:
                return self.send_json(404, {"error": "Post not found."})
            post.setdefault("comments", []).append({
                "userId": user["id"],
                "user": user["name"],
                "text": text,
                "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            })
            write_db(db)
            return self.send_json(201, post)

        if path == "/api/agents":
            name = str(body.get("name") or "").strip()
            prompt = str(body.get("systemPrompt") or "").strip()
            if not name or not prompt:
                return self.send_json(400, {"error": "name and systemPrompt are required."})
            agent = {
                "id": f"agt-{int(time.time() * 1000)}",
                "ownerId": user["id"],
                "name": name,
                "role": str(body.get("role") or "Custom AI Placement Agent").strip(),
                "badge": "Custom",
                "focus": str(body.get("focus") or "Personalized Guidance").strip(),
                "systemPrompt": prompt,
            }
            db.setdefault("agents", []).insert(0, agent)
            write_db(db)
            return self.send_json(201, agent)

        self.send_json(404, {"error": "Endpoint not found"})

    def do_PUT(self):
        path = urllib.parse.urlparse(self.path).path
        if path == "/api/profile":
            user = self.require_auth()
            if not user:
                return
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            view = qs.get("view", [""])[0]
            target_uid = qs.get("userId", [""])[0]
            if target_uid and target_uid != user["id"]:
                return self.send_json(403, {"error": "Read-only profile: you cannot modify another user's profile."})
            body = self.read_json_body()
            db = read_db()
            allowed_keys = ("name", "pronouns", "headline", "location", "institution", "contactEmail", "phone", "resumeUrl", "resumeName", "publicUrl", "linkedinUrl", "language", "connections", "followers", "featuredMentor", "mentorProfile", "avatarUrl", "bannerUrl", "about", "services", "experience", "education", "certifications", "skills", "connectedApps", "dashboard")
            if "linkedinUrl" in body and body["linkedinUrl"]:
                body["linkedinUrl"] = normalize_linkedin_url(body["linkedinUrl"])
            if isinstance(body.get("featuredMentor"), dict):
                fm_lu = normalize_linkedin_url(body["featuredMentor"].get("linkedinUrl") or "")
                body["featuredMentor"]["linkedinUrl"] = fm_lu
            if isinstance(body.get("mentorProfile"), dict) and body["mentorProfile"].get("linkedinUrl"):
                body["mentorProfile"]["linkedinUrl"] = normalize_linkedin_url(body["mentorProfile"]["linkedinUrl"])

            if "dashboard" in body and user["role"] != "admin":
                return self.send_json(403, {"error": "Only Placement Admin can edit Dashboard analytics."})
            rec = next((u for u in db.get("users", []) if u["id"] == user["id"]), None)
            if not rec:
                return self.send_json(404, {"error": "User not found"})
            raw_existing_dash = dict(((rec.get("profile") or {}).get("dashboard")) or {})
            prof = build_user_profile(rec, db)
            prof["dashboard"] = raw_existing_dash

            if view == "mentor":
                mentor = get_user_mentor_profile(rec, db)
                for key in allowed_keys:
                    if key in body and key not in ("mentorProfile",):
                        mentor[key] = body[key]
                mentor["linkedinUrl"] = normalize_linkedin_url(mentor.get("linkedinUrl", ""))
                prof["mentorProfile"] = mentor
                cur_fm = prof.get("featuredMentor") if isinstance(prof.get("featuredMentor"), dict) else {}
                prof["featuredMentor"] = {
                    "title": cur_fm.get("title") or "Featured Mentor & Community",
                    "mentorName": mentor.get("name") or cur_fm.get("mentorName") or "Mentor",
                    "description": mentor.get("about") or cur_fm.get("description") or "",
                    "linkedinUrl": mentor.get("linkedinUrl") or cur_fm.get("linkedinUrl") or ""
                }
                rec["profile"] = prof
                if user["role"] == "admin":
                    db["mentorProfile"] = mentor
                write_db(db)
                updated_mentor = get_user_mentor_profile(rec, db)
                return self.send_json(200, {
                    "profile": updated_mentor,
                    "user": sanitize_user(rec),
                    "mentorName": updated_mentor["name"],
                    "mentorLinkedinUrl": updated_mentor.get("linkedinUrl", ""),
                    "mentorSummary": updated_mentor
                })

            for key in allowed_keys:
                if key in body:
                    prof[key] = body[key]
            if isinstance(body.get("mentorProfile"), dict):
                merged_m = get_user_mentor_profile(rec, db)
                for mk, mv in body["mentorProfile"].items():
                    if mv is not None:
                        merged_m[mk] = mv
                merged_m["linkedinUrl"] = normalize_linkedin_url(merged_m.get("linkedinUrl", ""))
                prof["mentorProfile"] = merged_m
                fm_title = (prof.get("featuredMentor") or {}).get("title") or "Featured Mentor & Community"
                prof["featuredMentor"] = {
                    "title": fm_title,
                    "mentorName": merged_m.get("name") or "Mentor",
                    "description": merged_m.get("about") or "",
                    "linkedinUrl": merged_m.get("linkedinUrl") or ""
                }
                if user["role"] == "admin":
                    db["mentorProfile"] = merged_m
            elif isinstance(body.get("featuredMentor"), dict):
                merged_m = get_user_mentor_profile(rec, db)
                fm = body["featuredMentor"]
                if str(fm.get("mentorName") or "").strip():
                    merged_m["name"] = str(fm["mentorName"]).strip()
                if str(fm.get("description") or "").strip():
                    merged_m["about"] = str(fm["description"]).strip()
                if fm.get("linkedinUrl"):
                    merged_m["linkedinUrl"] = normalize_linkedin_url(fm["linkedinUrl"])
                merged_m["featuredMentor"] = fm
                prof["mentorProfile"] = merged_m
                if user["role"] == "admin":
                    db["mentorProfile"] = merged_m

            if "name" in body and str(body["name"]).strip():
                rec["name"] = str(body["name"]).strip()[:100]
            if "headline" in body and str(body["headline"]).strip():
                rec["headline"] = str(body["headline"]).strip()[:180]
            if "dashboard" in body and isinstance(body["dashboard"], dict):
                merged_dash = dict(raw_existing_dash)
                merged_dash["profileViews"] = max(0, int(body["dashboard"].get("profileViews") or 0))
                merged_dash["searchAppearances"] = max(0, int(body["dashboard"].get("searchAppearances") or 0))
                req_imp = int(body["dashboard"].get("postImpressions") or 0)
                if req_imp > 0:
                    merged_dash["postImpressionsOverride"] = req_imp
                else:
                    merged_dash.pop("postImpressionsOverride", None)
                prof["dashboard"] = merged_dash
            else:
                prof["dashboard"] = raw_existing_dash
            rec["profile"] = prof
            write_db(db)
            user_mentor = get_user_mentor_profile(rec, db)
            return self.send_json(200, {
                "profile": build_user_profile(rec, db),
                "user": sanitize_user(rec),
                "mentorName": user_mentor["name"],
                "mentorLinkedinUrl": user_mentor.get("linkedinUrl", ""),
                "mentorSummary": user_mentor
            })

        m_app = re.match(r"^/api/applications/([^/]+)$", path)
        if m_app:
            user = self.require_admin()
            if not user:
                return
            body = self.read_json_body()
            status = str(body.get("status") or "").strip()
            allowed = ("Submitted", "Shortlisted", "Interviewing", "Selected", "Rejected")
            if status not in allowed:
                return self.send_json(400, {"error": "Invalid application status."})
            db = read_db()
            app_item = next((a for a in db.get("applications", []) if a["id"] == m_app.group(1)), None)
            if not app_item:
                return self.send_json(404, {"error": "Application not found"})
            app_item["status"] = status
            write_db(db)
            return self.send_json(200, app_item)

        m_post = re.match(r"^/api/posts/([^/]+)$", path)
        if m_post:
            user = self.require_auth()
            if not user:
                return
            body = self.read_json_body()
            db = read_db()
            post = next((p for p in db.get("posts", []) if p["id"] == m_post.group(1)), None)
            if not post:
                return self.send_json(404, {"error": "Post not found"})
            if user["role"] != "admin" and post.get("ownerId") != user["id"] and post.get("author") != user["name"]:
                return self.send_json(403, {"error": "You can only edit your own posts."})
            if "text" in body and str(body["text"]).strip():
                post["text"] = str(body["text"]).strip()
            if "category" in body and str(body["category"]).strip():
                post["category"] = str(body["category"]).strip()
            if "image" in body:
                post["image"] = str(body["image"] or "").strip()
            if "video" in body:
                post["video"] = body["video"]
            if "document" in body:
                post["document"] = body["document"]
            if "celebration" in body:
                post["celebration"] = body["celebration"]
            if "poll" in body:
                post["poll"] = body["poll"]
            if "project" in body:
                post["project"] = body["project"]
            write_db(db)
            return self.send_json(200, post)

        m_drive = re.match(r"^/api/drives/([^/]+)$", path)
        if m_drive:
            user = self.require_admin()
            if not user:
                return
            body = self.read_json_body()
            db = read_db()
            drive = next((d for d in db.get("drives", []) if d["id"] == m_drive.group(1)), None)
            if not drive:
                return self.send_json(404, {"error": "Drive not found"})
            for k in ("company", "role", "package", "date", "location", "status", "rounds"):
                if k in body and str(body[k]).strip():
                    drive[k] = str(body[k]).strip()
            if "minCgpa" in body:
                drive["minCgpa"] = max(0.0, min(10.0, float(body["minCgpa"] or 6.0)))
            if "branches" in body:
                br = body["branches"]
                drive["branches"] = [s.strip().upper() for s in br.split(",") if s.strip()] if isinstance(br, str) else br
            if "logoUrl" in body:
                raw_logo = str(body.get("logoUrl") or "").strip()
                drive["logoUrl"] = raw_logo if raw_logo.startswith(("/uploads/", "./images/", "https://", "http://")) else ""
            write_db(db)
            return self.send_json(200, drive)

        self.send_json(404, {"error": "Not found"})

    def do_PATCH(self):
        path = urllib.parse.urlparse(self.path).path
        m_app = re.match(r"^/api/applications/([^/]+)$", path)
        if m_app:
            user = self.require_admin()
            if not user:
                return
            body = self.read_json_body()
            status_val = str(body.get("status") or "").strip()
            allowed = {"Submitted", "Shortlisted", "Interviewing", "Selected", "Rejected"}
            if status_val not in allowed:
                return self.send_json(400, {"error": "Invalid application status."})
            db = read_db()
            app_item = next((a for a in db.get("applications", []) if a["id"] == m_app.group(1)), None)
            if not app_item:
                return self.send_json(404, {"error": "Application not found."})
            app_item["status"] = status_val
            write_db(db)
            return self.send_json(200, app_item)
        self.send_json(404, {"error": "Not found"})

    def do_DELETE(self):
        path = urllib.parse.urlparse(self.path).path
        m_agent = re.match(r"^/api/agents/([^/]+)$", path)
        if m_agent:
            user = self.require_auth()
            if not user:
                return
            aid = m_agent.group(1)
            db = read_db()
            target = next((a for a in db.get("agents", []) if a["id"] == aid), None)
            if not target:
                return self.send_json(404, {"error": "Agent not found"})
            if target.get("badge") != "Custom" or (target.get("ownerId") and target["ownerId"] != user["id"] and user["role"] != "admin"):
                return self.send_json(403, {"error": "You cannot delete this agent."})
            db["agents"] = [a for a in db.get("agents", []) if a["id"] != aid]
            write_db(db)
            return self.send_json(200, {"deleted": aid})

        m_drive = re.match(r"^/api/drives/([^/]+)$", path)
        if m_drive:
            user = self.require_admin()
            if not user:
                return
            db = read_db()
            before = len(db.get("drives", []))
            db["drives"] = [d for d in db.get("drives", []) if d["id"] != m_drive.group(1)]
            if len(db["drives"]) == before:
                return self.send_json(404, {"error": "Drive not found"})
            write_db(db)
            return self.send_json(200, {"deleted": m_drive.group(1)})

        m_user = re.match(r"^/api/users/([^/]+)$", path)
        if m_user:
            user = self.require_admin()
            if not user:
                return
            uid = m_user.group(1)
            if uid == user["id"]:
                return self.send_json(400, {"error": "Cannot delete your own active admin account."})
            db = read_db()
            before = len(db.get("users", []))
            db["users"] = [u for u in db.get("users", []) if u["id"] != uid]
            if len(db["users"]) == before:
                return self.send_json(404, {"error": "User not found"})
            for rem in db["users"]:
                for key in ("connections", "following", "connectionRequests"):
                    if rem.get(key):
                        rem[key] = [x for x in rem[key] if x != uid]
            write_db(db)
            return self.send_json(200, {"deleted": uid})

        m_app = re.match(r"^/api/applications/([^/]+)$", path)
        if m_app:
            user = self.require_admin()
            if not user:
                return
            body = self.read_json_body()
            status = str(body.get("status") or "").strip()
            allowed = ("Submitted", "Shortlisted", "Interviewing", "Selected", "Rejected")
            if status not in allowed:
                return self.send_json(400, {"error": "Invalid application status."})
            db = read_db()
            app_item = next((a for a in db.get("applications", []) if a["id"] == m_app.group(1)), None)
            if not app_item:
                return self.send_json(404, {"error": "Application not found"})
            app_item["status"] = status
            write_db(db)
            return self.send_json(200, app_item)

        m_post = re.match(r"^/api/posts/([^/]+)$", path)
        if m_post:
            user = self.require_auth()
            if not user:
                return
            pid = m_post.group(1)
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            permanent = qs.get("permanent", [""])[0].lower() in ("1", "true", "yes")
            db = read_db()
            if permanent:
                deleted = db.get("deletedPosts", [])
                target = next((p for p in deleted if p["id"] == pid), None)
                if not target:
                    return self.send_json(404, {"error": "Removed post not found in Trash."})
                if user["role"] != "admin" and target.get("ownerId") != user["id"] and target.get("author") != user["name"]:
                    return self.send_json(403, {"error": "You can only permanently delete your own posts."})
                db["deletedPosts"] = [p for p in deleted if p["id"] != pid]
                write_db(db)
                return self.send_json(200, {"deleted": pid, "permanent": True})
            target = next((p for p in db.get("posts", []) if p["id"] == pid), None)
            if not target:
                return self.send_json(404, {"error": "Post not found"})
            if user["role"] != "admin" and target.get("ownerId") != user["id"] and target.get("author") != user["name"]:
                return self.send_json(403, {"error": "You can only remove your own posts."})
            db["posts"] = [p for p in db.get("posts", []) if p["id"] != pid]
            archived = dict(target)
            archived["deletedAt"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            archived["deletedBy"] = user["name"]
            archived["deletedById"] = user["id"]
            db.setdefault("deletedPosts", []).insert(0, archived)
            write_db(db)
            return self.send_json(200, {"deleted": pid, "softDeleted": True, "deletedPost": archived})

        self.send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 8080), ACETHandler)
    print("ACET Connect Secure Server running on http://127.0.0.1:8080")
    server.serve_forever()
