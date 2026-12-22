# UI Components & Live Chat Rooms

This repository contains two parts:
- `track-a`: Next.js UI components set up with Storybook (Button, Input, ProductCard)
- `track-b`: Real-time chat rooms using Express, Socket.io, and React

## Track A (Storybook)

```bash
cd track-a
npm install
npm run storybook
```

To build the static Storybook bundle:

```bash
npm run build-storybook
```

## Track B (Live Chat)

Start the backend server:

```bash
cd track-b/backend
npm install
cp .env.example .env
npm run dev
```

Start the frontend in a second terminal:

```bash
cd track-b/frontend
npm install
cp .env.example .env
npm run dev
```

## Deployment Notes

- `track-a` builds statically to `storybook-static/` (ready for Vercel with Root Directory set to `track-a`).
- `track-b/frontend` deploys to Vercel (Root Directory: `track-b/frontend`, with `VITE_SOCKET_URL` pointing to the socket server).
- `track-b/backend` needs a persistent Node host with WebSockets (such as Render or a Docker Space via the included `Dockerfile`).
