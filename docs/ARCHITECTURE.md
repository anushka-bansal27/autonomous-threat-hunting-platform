# System Architecture

1. **Ingestion (`/api/ingest`, `/api/seed`, `/api/live-threats`)**: Normalizes telemetry and external CISA KEV / Abuse.ch Feodo feeds into Firestore `events`.
2. **Detection (`src/lib/detection/index.ts`)**: Evaluates 15 MITRE ATT&CK rules (`RUL-01`–`RUL-15`).
3. **Hunting & Correlation (`src/lib/hunting/index.ts`, `src/lib/correlation/index.ts`)**: Queries related events within a ±15-minute window and stitches chronological attack chains.
4. **Risk & AI Explanation (`src/lib/risk/index.ts`, `src/lib/ai/index.ts`)**: Computes deterministic 0–100 risk scores and generates plain-English dossiers.
5. **SOAR Playbook (`/api/incidents/playbook`)**: Executes 5-step containment with SHA-256 integrity sealing.
