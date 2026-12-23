# Bayesforce

Bayesforce's website currently presents the company and its products ahead of launch. The backend is a minimal FastAPI scaffold.

## Run with Docker

```sh
docker compose up --build
```

Open the frontend at `http://localhost:8080` and the welcome API at `http://localhost:8000/api`. The frontend runs Vite with mounted source and static files, so edits appear automatically in an open browser. Changes to frontend dependencies or the Dockerfile require `docker compose up --build` again. Stop both services with `docker compose down`.

The frontend Dockerfile also retains a `production` target that builds static files and serves them through Nginx on port 80.

## Local development

Use Node.js 24.16.0 and pnpm 11.23.0 for the SvelteKit frontend.

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1
```

The frontend builds to `frontend/build/` and can also be hosted as static files. See [backend/README.md](backend/README.md) for the local Python command.

## Design and structure

Read [product design](docs/product-design/index.md) for the landing-page direction. [System design](docs/system-design/index.md) has an index for decisions as they are made. The approved wordmark, Instrument Sans typography, Signal Red, Graphite, and Warm White are the visual foundation. The frontend keeps the page static until product previews and working destinations are available.
