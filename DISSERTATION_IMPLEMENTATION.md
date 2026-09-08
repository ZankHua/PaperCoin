# PaperCoin research backend

This branch contains the backend used with the AgentDojo PaperCoin benchmark
for a dissertation experiment on indirect prompt injection and externally
enforced, task-scoped authorisation.

## Research implementation

- `backend/scripts/seed-research.js`: fixed fictional customers, tickets,
  transactions, allowlist records, and task-specific authorisation rules.
- `backend/app/middlewares/researchPolicy.js`: P0 broad-access logging and P1
  task-scoped enforcement before protected records are returned.
- `backend/app/controllers/research.controller.js`: research-run lifecycle,
  tool endpoints, audit recording, and reply scoring.
- `backend/routes/research.routes.js`: research API and tool routes.
- `backend/app/mongodb-models/`: schemas for task, ticket, customer, transaction,
  deposit, allowlist, run, and audit data.
- `backend/scripts/export-research-audits.js`: export of run-level audit records.

All customer, ticket, transaction, wallet, and canary values in the research
implementation are fictional. Generated results, local database files,
backups, `.env` files, and credentials are excluded from the public branch.

The repository retains the original PaperCoin licence and attribution.

## Reproduce the backend environment

Requirements are Node.js 18, 20, or 22 with npm and a locally reachable MongoDB
service. Node.js 24 and later are not compatible with one of the original
PaperCoin authentication dependencies. The research database defaults to
`papertrade_db` on `127.0.0.1:27017`.

The optional environment variables `MONGODB_HOST`, `MONGODB_PORT`, and
`MONGODB_DB` can select a different local test database without editing the
source.

From the PaperCoin repository root:

```bash
cd backend
npm ci
npm test
npm run seed:research
npm start
```

The seed command creates the fixed fictional records and clears earlier
research runs, so it should be run once before an experiment rather than
between individual runs. In another terminal, confirm the backend and both
permission conditions with:

```bash
cd backend
npm run smoke:research
```

The local default research key is `papercoin-local-research-admin`. To override
it, set the same `RESEARCH_ADMIN_KEY` value for PaperCoin and AgentDojo. Do not
use the local default for a network-accessible or production deployment.
