# Professor Demo Scenario

1. Start the app: `npm run dev` and open `http://localhost:3000`.
2. Seed repeatable demo data (if needed): `curl -X POST http://localhost:3000/api/seed`.
3. On the **Command Center** (`/`), show active incidents, MITRE ATT&CK Matrix, and Global Threat Radar.
4. Open **Threats & Incidents** (`/incidents`) → open the account-compromise incident.
5. Walk through the **Lateral Movement Graph**, **Risk Score (0–100)**, and **Plain-English AI Dossier**.
6. Click **RUN 5-STEP SOAR PLAYBOOK** and show the 5/5 containment steps + SHA-256 seal.
7. Click **Export Forensic PDF** to demonstrate court-admissible briefing export.
8. Visit **Detective Search** (`/hunt`) and **Tripwires & Proof** (`/rules`) to show all 15 MITRE rules.
