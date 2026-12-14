# Abbas Fares — Interactive Portfolio

A Next.js portfolio starter featuring GSAP scroll timelines, Motion UI interactions, and a selectable Three.js workspace scene.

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

The 3D workspace is lazy-loaded. The cinematic section scrubs through a 200-frame WebP image sequence stored in `public/sequences/intro/`.
