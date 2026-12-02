# API Specification

- `POST /api/seed` — Seeds coherent demo scenarios (account compromise, port scan, suspicious process + network egress, benign activity) into Firestore.
- `POST /api/live-threats` — Pulls live indicators from CISA KEV and Abuse.ch Feodo Tracker.
- `POST /api/ingest` — Ingests a raw security event and runs the 5-stage pipeline.
- `POST /api/hunt` — Runs an entity-based threat hunt query.
- `POST /api/incidents/action` — Updates incident status or runs deep hunt.
- `POST /api/incidents/playbook` — Executes the 5-step SOAR containment playbook and stamps a SHA-256 seal.
