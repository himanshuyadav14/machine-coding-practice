# machine-coding-practice

A monorepo with two independent apps:

```
machine-coding-practice/
├── frontend/            # React app (Create React App, JS + TypeScript)
│   ├── public/
│   └── src/
│       ├── App.js
│       └── components/
├── backend/             # Node.js + Express API in TypeScript, with Redis
│   ├── docker-compose.yml   # Redis on port 6379
│   ├── .env.example
│   └── src/
│       ├── index.ts         # app entry, /health endpoint
│       ├── routes/
│       ├── middlewares/
│       └── utils/           # redis client
└── README.md
```

Each app has its own `package.json` and `node_modules`. Install and run each one from its own folder.

## Prerequisites

- Node.js 20+
- Docker (optional, for the local Redis container)

## Frontend

```bash
cd frontend
npm install
npm start        # dev server at http://localhost:3000
npm run build    # production build into frontend/build
```

## Backend

```bash
cd backend
npm install
cp .env.example .env     # adjust PORT / CORS_ORIGIN / REDIS_URL if needed

# Start Redis (port 6379)
docker compose up -d     # or: npm run redis:up

npm run dev              # tsx watch mode at http://localhost:4000
npm run build            # compile TypeScript to backend/dist
npm start                # run the compiled build (run `npm run build` first)
npm run typecheck        # type-check without emitting
```

Check it's running:

```bash
curl http://localhost:4000/health
# {"status":"ok","uptime":1.2,"timestamp":"...","redis":"up"}
```

The server still starts when Redis isn't reachable. In that case `/health` reports `"redis":"down"`.

Stop Redis with `docker compose down` (or `npm run redis:down`). Add `-v` to also delete the stored data volume.

### Environment variables

| Variable      | Default                  | Purpose                     |
|---------------|--------------------------|-----------------------------|
| `PORT`        | `4000`                   | HTTP port                   |
| `CORS_ORIGIN` | `http://localhost:3000`  | Allowed frontend origin     |
| `REDIS_URL`   | `redis://localhost:6379` | Redis connection string     |

## TypeScript

- **frontend:** `tsconfig.json` has `allowJs: true`, `checkJs: false` and `strict: true`. Existing `.js` components work unchanged and aren't type-checked. New `.ts`/`.tsx` files are strictly checked, and `.js` and `.tsx` files can import each other. Type errors appear in the dev server output.
- **backend:** everything under `src/` is TypeScript. `npm run dev` uses `tsx` and doesn't type-check, so run `npm run typecheck` (or `npm run build`) to catch type errors.

## Running both together

Use two terminals: run `npm start` in `frontend/` and `npm run dev` in `backend/`. The frontend runs on port 3000 and the backend on port 4000. CORS is already set up to allow the frontend's origin.
