# Atom: Generative Particle Study

Atom is a fullscreen creative-coding experiment at `/atom`. A Three.js particle
system morphs between six procedural forms: an atom, a fixed-gear bicycle, a
deadlift, coffee, code, and a heart.

The particle positions are calculated by the app using coordinate geometry and
parametric curves. Claude does not generate or simulate the geometry; the
Anthropic API provides a short reflection about the visual ideas when the user
asks for one.

## Project structure

- `src/pages/AtomPage.tsx` builds the Three.js scene, particle shapes, transitions,
  and fullscreen controls.
- `functions/atomContent.js` calls Claude and returns a short Atom insight.
- `functions/index.js` exposes the insight handler through the `api` function.
- `firebase.json` routes `/api/**` requests to that function.
- `src/data/projects.ts` and `src/data/homepageProjects.ts` describe the project
  for the portfolio.

## Run the visualization locally

From the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:5173/atom`. The particle animation works in the Vite
development server. Claude-generated insights require the Firebase function
backend and a server-side `ANTHROPIC_API_KEY`.

## Deploy

Set the Anthropic key as a Firebase Functions secret; do not put it in frontend
environment variables or commit it:

```bash
firebase functions:secrets:set ANTHROPIC_API_KEY
npm run build
firebase deploy
```

The frontend requests:

```text
GET /api/generate-atom-insight?count=1
```

The endpoint returns an `insights` array. The function limits each response to
four short prompts and displays a friendly error in the interface if generation
fails.
