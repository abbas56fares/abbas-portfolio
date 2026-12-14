# Abbas Fares — Interactive Portfolio

A Next.js portfolio featuring GSAP scroll timelines, Motion UI interactions, a selectable Three.js workspace, and a continuous scroll-controlled 3D camera journey.

## Requirements

- Node.js 20.9+
- npm 10+

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Customize demo content

Edit the typed data in `src/content/`:
- `profile.ts`
- `projects.ts`
- `skills.ts`
- `experience.ts`

Replace the demo CV at `public/documents/cv.pdf`, add your project screenshots under `public/images/projects/`, and replace the sample 3D scene in `src/features/workspace/` when you have a custom model.

The portfolio includes a continuous WebGL scene in the cinematic section. Scrolling scrubs a camera travelling through a long 3D environment; scrolling upward reverses the journey. It is rendered continuously by Three.js rather than assembled from repeated/interpolated image frames. The rest of the portfolio remains usable if WebGL is unavailable.
