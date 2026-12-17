# Bayesforce

Bayesforce's website currently presents the company and its products ahead of launch. The backend is a minimal FastAPI scaffold.

## Run with Docker

The frontend installs `@bayesforce/ui` from GitHub Packages. Authenticate once with `npm login --scope=@bayesforce --auth-type=legacy --registry=https://npm.pkg.github.com` using a token with `read:packages` before building locally or with Docker.

```sh
docker compose up --build
```

Open the coming-soon page at `http://localhost:8080` and the welcome API at `http://localhost:8000/api`. Stop both services with `docker compose down`.

## Local development

Use Node.js 24.16.0 and pnpm 11.23.0 for the SvelteKit frontend.

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1
```

The frontend builds to `frontend/build/` and can also be hosted as static files. See [backend/README.md](backend/README.md) for the local Python command.

## Design and structure

Read [product design](docs/product-design/index.md) for the landing-page direction. [System design](docs/system-design/index.md) has an index for decisions as they are made. The approved wordmark, Manrope typography, Signal Red, Graphite, and Warm White are the visual foundation. The frontend keeps the page static until product previews and working destinations are available.
