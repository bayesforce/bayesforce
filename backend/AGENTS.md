# Backend engineering contract

Stack: FastAPI.

The repository [AGENTS.md](../AGENTS.md) applies throughout this subtree. The rules below are backend-specific.

## Architecture

- Keep HTTP routers focused on transport validation, authorization, orchestration, and response mapping.
- Keep substantive business rules independent of HTTP, ORM models, and job entry points. Introduce ports, repositories, and provider adapters where complexity or integrations justify the boundary; simple CRUD does not require separate domain or use-case layers.
- Use explicit transactions and clearly owned state transitions.

## Database Boundary

- `../../bayesforce-data/` owns database schemas, migrations, seeds, and snapshot manifests. Do not create a local `alembic/` directory or duplicate migration history here.
- Application ORM mappings and request/response schemas may live here; keep database mappings compatible with the centrally managed schema.
- Keep database ownership separate from other products; do not access their tables directly.

## Contracts and failures

- Use typed request/response schemas and consistent, safe API errors.
- Include contextual diagnostics and correlation IDs in logs without exposing sensitive data.

## Content Publishing

- Supply published content with stable slugs, author/publisher identity, accurate publication/update dates, and SEO metadata for rendering and discovery. Keep cache freshness consistent with publishing changes and exclude drafts/private content from public responses.

## Background Work

- Introduce queues and workers only when the workload or reliability requirements justify them. Job handlers orchestrate reusable application behavior.
- Design durable jobs with appropriate idempotency, retries, backoff, timeouts, observability, and failure handling. Maintain consistency between database state and asynchronous events where necessary.
