# Git Workflow

## Branch policy

- `main`: stable, reviewed, demo-ready project only.
- `dev`: integration branch for completed and in-progress features.
- `feature/<short-name>`: optional short-lived branches for individual features, branched from `dev`.

All development changes go to `dev` (or a feature branch merged into `dev`). Do not commit feature work directly to `main`.

## Completion and release

1. Implement and test a feature on a feature branch or directly on `dev`.
2. Review the diff and verify the app/backend still work.
3. Merge feature branches into `dev`.
4. When the full project is complete and accepted, open a pull request from `dev` to `main`.
5. Merge that pull request only after final review and end-to-end validation.

No automatic merge from `dev` to `main`.

## Commit conventions

Use concise conventional prefixes where practical:

- `feat:` new functionality
- `fix:` bug fix
- `docs:` documentation
- `test:` tests
- `refactor:` internal restructuring
- `chore:` tooling/configuration

## Collaboration split

- Assistant: repository structure, backend, API, MQTT integration, database layer, notification integration, mobile app and documentation; provide tested code and setup instructions.
- User: Wokwi/ESP32 firmware and circuit work when direct simulator/hardware interaction is needed. Assistant provides exact wiring, code, configuration and test steps, then reviews user-provided results.
- Shared: agree on MQTT topics, JSON schema, thresholds, and acceptance tests before changing contracts.
