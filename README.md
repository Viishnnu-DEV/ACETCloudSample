# ACET AI Placement Platform (3D WebGL Edition)

Interactive 3D Campus Placement Drives & Gen AI Career Portal built with Node.js, Express, Three.js WebGL (with pure-canvas 3D fallback), Docker, Kubernetes, GitHub Actions, Jenkins, and Terraform.

## Quick Start

### Run with Docker Compose (Recommended)
```bash
cp .env.example .env
# Optional: set GEMINI_API_KEY in .env for live Gemini responses
docker compose up --build -d
```
Open `http://localhost:3000`.

### Run with Node.js
```bash
npm install
npm start
```

### Static 3D Frontend Preview (without Node.js)
```bash
python -m http.server 8080 --directory public
```
The UI automatically falls back to client-side 3D preview mode when `/api/*` is offline.

## API Endpoints
- `GET /health` — Service & AI mode status (`gemini-live` or `local-agent-fallback`)
- `GET /api/drives` — List all placement drives
- `POST /api/drives` — Add a new placement drive (spawns a new 3D satellite in orbit)
- `POST /api/eligibility` — Filter eligible drives by `cgpa` and `branch`
- `POST /api/apply` — Submit a student application
- `GET /api/applications` — List submitted applications
- `POST /api/chat` — Query the Gen AI Placement Agent
