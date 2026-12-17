# Bayesforce Repository Engineering Contract

## About

This repository is the official Bayesforce website, showcasing our vision, solutions, products and approach to AI Capability Engineering.

## Objective

Ship maintainable, production-quality software that a human can understand and operate without AI assistance. Optimize for clarity and correctness over minimum code or maximum abstraction.

## Commercial Discoverability

- Treat qualified organic inbound as a product goal. Proactively suggest high-value improvements to buyer-focused content, search and AI-assisted discovery, and conversion when relevant to the work.
- Make the relationship between Bayesforce and its products explicit and consistent, including ThinkLab's identity as a Bayesforce learning platform.
- Allow reputable search and user-directed AI agents to discover public content while treating model-training crawler preferences separately. Preserve authentication, authorization, rate limits, and abuse controls; `robots.txt` and claimed bot identities never grant access to protected data or actions.

## Before Editing

- Inspect relevant code, tests, and existing conventions before modifying anything.
- For nontrivial work, identify affected capabilities, contracts, risks, and a short implementation plan.
- Keep changes scoped. Do not silently refactor unrelated code, change public contracts, add dependencies, or introduce infrastructure.

## Git Workflow

- `main` is production; `dev` is the integration branch. After initialization, create short-lived branches from `dev`, named `<type>/<capability>/<description>`.
- Merge changes into `dev` through PRs. Only the same repository's `dev` branch may be promoted to `main` through a PR; do not commit directly to either branch.
- Commit, push, merge, or deploy only when authorized by the user. Release PRs include a Semantic Versioning bump and changelog.

## Architecture and Code Organization

- Organize by business capability and not technical layer, with directional dependencies and no circular feature imports. Colocate a capability's behavior, contracts, and integrations.
- Prefer descriptive domain names, explicit inputs/outputs, strong types, detailed understandable error messages, and cohesive functions.
- Avoid generic utils/helpers/common dumping grounds, speculative abstractions, and clever code.
- Prefer short maintainable files. Treat ~400 lines per file as a review signal, not a hard limit. Split by responsibility, never arbitrarily. Refactor for cognitive complexity and mixed responsibilities, not line count alone.
- Comment purposefully to explain intent, invariants, and non-obvious tradeoffs. Let names and types explain mechanics; do not narrate obvious code.
- Handle failures explicitly. No shortcuts, workarounds, or smart patchworks. Solve issues via best engineering practices.

## Correctness

- Apply risk-based testing: prioritize business-critical logic, complex behavior, API contracts, security boundaries, and bug regressions. Avoid redundant, trivial, or implementation-coupled tests; do not require new tests for every change.
- Keep unit tests in a dedicated `tests/` folder within the feature or module they exercise, such as `features/insights/tests/`; do not scatter test files alongside production files. Put tests spanning multiple features under `frontend/tests/` or `backend/tests/`, grouped by purpose.
- Prefer fast, deterministic unit tests; add integration and end-to-end tests selectively for cross-component behavior and critical user journeys.
- Run tests when the user requests them, normally before a commit. Do not automatically run or repeat test suites after every prompt. Report clearly when tests have not been run.
- Never weaken existing tests or bypass required checks to make changes pass. Validate inputs, enforce authorization, protect secrets, and keep side effects explicit.

## Reference

Read `docs/system-design/` for structural changes and `docs/product-design/` for visual changes, when they exist.
