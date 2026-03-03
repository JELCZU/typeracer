Markdown# TypeRacer Multiplayer

Real-time multiplayer typing game with WPM & accuracy tracking.

Players compete in timed rounds typing random sentences.

## Quick Start

```bash
# Install all libraries
npm i
# Backend in development mode (default port: 3001 for backend)\
npm run dev:backend
# frontend in development mode (default port: 3000 for backend)
npm run dev

src/
├── lib/
│   └── socket/
│       └── client.ts     ← WebSocket client (connects to ws://localhost:3001)
├── backend/
│   ├── server.ts
│   └── ...               ← game logic, rounds, players, scoring
└── frontend/             ← Svelte / React / whatever you're using

```
## Functionalities
- Timed rounds with random sentences
- Real-time player list & statistics update
- WPM and accuracy calculation
- Round winner announcement
- Automatic input reset on new round
- Responsive leaderboard table with sorting
- Multiple concurrent players support
- Player name persistence (localStorage)
- Basic disconnect / connection error handling

## Future improvements
- Persistent results storage (database)
- Global / per-room leaderboard
- Round history
- Player join/leave notifications
- Pause / restart round functionality
- More Unit & some integration tests