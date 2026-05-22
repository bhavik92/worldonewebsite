# World One Enterprise - Product Requirements Document

## Original Problem Statement
Build a high-tech website with clean visuals for World One Enterprise. The company has 5 sector groups:
1. AI Data Centre (Astra Cyber City)
2. Surveillance System (Hawkeye-Sentinel)
3. Tactical Defence
4. Hypercube Data Centre
5. Green Energy (HYMAX)

Source PDFs: Astra Cyber City, Hawkeye-Sentinel Surveillance, Hypercube Sovereign AI, HYMAX Green Energy. Tactical Defence content was authored based on the other sectors' tech stack.

## User Design Choices
- Theme: Clean modern look with deep navy + silver/white, subtle animations
- Hero: Abstract tech / animated background — later replaced by user-provided data center image slider (2 images, 5s auto-rotate, ken-burns zoom)
- Sectors: Dedicated full sections on home + dedicated detail pages per sector
- CTAs: Contact form + downloadable brochures
- Logo: User-provided "no bg logo wo.png" globe logo in header + footer

## Architecture
- Frontend: React + Tailwind + shadcn/ui + lucide-react icons + axios
- Backend: FastAPI + Motor (async MongoDB) + Pydantic v2
- Database: MongoDB (collections: contact_submissions, brochure_downloads, status_checks)
- Routing: React Router. `/` home, `/sector/:sectorId` detail pages

## What's Been Implemented (2026-05-22)
### Frontend
- Header with company logo, sticky nav, mobile menu
- Hero: 2-image slider with ken-burns zoom, 5s auto-rotation, manual slide indicators
- About section with vision/mission glass-cards + 4 stats
- 5 sector sections on homepage with features, specs, and "Explore More Details" buttons
- 5 dedicated sector detail pages (`/sector/:sectorId`) with overview, capabilities, technical specs (3 categories), use cases, consortium partners (AI DC only), CTA
- Brochures section: 6 brochure cards with backend-tracked download
- Contact section: Full form posting to `/api/contact`
- Footer with company info, social links, quick nav

### Backend (`/api` prefix)
- `POST /api/contact` — create contact submission
- `GET /api/contact[?status=...&limit=...]` — list submissions (admin)
- `GET /api/contact/{id}` — single submission
- `PATCH /api/contact/{id}` — update status
- `POST /api/brochure/download` — track a download (captures IP, user-agent)
- `GET /api/brochure/downloads[?brochure_id=...]` — list downloads (admin)
- `GET /api/brochure/stats` — aggregated stats per brochure
- All endpoints validated via 20 automated tests (100% pass)

## What's Not Implemented / Backlog
### P1
- Authentication for admin endpoints (`GET /api/contact`, `GET /api/brochure/*`) — currently public, exposes PII
- Real PDF files for brochure downloads — currently only tracks click, no actual file served
- Email notification on contact submission (e.g., SendGrid/Resend)

### P2
- Admin dashboard UI to view/manage contact submissions and download stats
- Status enum validation on `PATCH /api/contact` (currently accepts any string)
- Return 201 Created instead of 200 for POST endpoints (REST convention)
- Share single MongoDB client between server.py and routes.py
- Real interactive map in contact section (Google Maps / Mapbox)
- Search / filter on brochures section
- Multi-language support (English + Hindi)

### P3
- Live chat widget for inquiries
- Newsletter signup
- Case studies / press releases section
- Career / hiring portal

## Test Credentials
N/A — no authentication implemented yet.

## Key Files
- `/app/backend/server.py` — FastAPI app, status_check endpoints, imports feature_router
- `/app/backend/routes.py` — Contact + Brochure models and endpoints
- `/app/frontend/src/App.js` — Router config
- `/app/frontend/src/pages/HomePage.jsx` — Home composition
- `/app/frontend/src/pages/SectorDetailPage.jsx` — Per-sector detail page
- `/app/frontend/src/components/HeroSection.jsx` — Image slider
- `/app/frontend/src/components/ContactSection.jsx` — Form → POST /api/contact
- `/app/frontend/src/components/BrochuresSection.jsx` — Download → POST /api/brochure/download
- `/app/frontend/src/data/mock.js` — Sector content (extracted from user PDFs)
