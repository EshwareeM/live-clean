# Live Clean

Minimizing Chemical Use in Daily Life — a full-stack educational and interactive website.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion + Lucide Icons
- Backend: Node.js + Express (ES Modules)
- Data: JSON file storage (pledges)

## Local Development
1. Install dependencies:
```bash
npm run install:all
```
2. Start both servers (frontend + backend):
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Production-like Start
```bash
npm start
```

## Backend Endpoints
- GET `/api/chemicals`
- GET `/api/alternatives`
- GET `/api/blogs`
- GET `/api/pledges`
- POST `/api/pledges` { name, email }

Pledges are stored in `data/pledges.json`.

## Environment
No env required. CORS open for local dev. Ensure ports 5173 and 5000 are free.

## License
MIT
