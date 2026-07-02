# BioLens Frontend

This frontend is built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and React Query. It provides the search interface, autosuggest dropdown, and dashboard views for gene and mutation analysis.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Configuration

- The frontend uses `NEXT_PUBLIC_API_URL` to point to the backend API.
- If unset, it defaults to `http://127.0.0.1:8000`.

## Deploy

- Build with `npm run build`.
- Start with `npm run start`.
