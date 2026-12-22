# Prompts Log

Notes on the prompts I used while putting together the Storybook library and Socket.io chat app.

## Storybook Setup (`track-a`)

1. Asked for a clean Storybook 8 setup (`@storybook/react-vite`) inside the Next.js workspace with `@storybook/addon-essentials` and `@storybook/addon-themes`.
2. Built isolated stories for `Button`, `Input`, and `ProductCard` with interactive controls for variants, disabled states, errors, and stock status.
3. Added CSS variables for light and dark themes in `app/globals.css` and wired the theme switcher inside `.storybook/preview.js`.
4. Added `track-a/vercel.json` so `npm run build-storybook` outputs `storybook-static` for static hosting.

## Socket.io Chat Rooms (`track-b`)

1. Set up an Express + Socket.io backend (`src/server.js`) that logs client connections and enables CORS for the React client.
2. Added a username + channel join flow on the client before opening the socket connection, and handled `socket.disconnect()` in `useEffect` cleanup so React StrictMode does not open duplicate connections.
3. Added typing events (`typing_start` / `typing_stop`) with a short timeout so other users in the same channel see who is typing.
4. Scoped all messages and typing indicators to the active room (`General`, `Tech Support`, `Random`) using `socket.join(room)` and `io.to(room)`.
