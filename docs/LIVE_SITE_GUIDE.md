# Live Site User Guide — DETECTIVE (Autonomous Cyber Threat Hunting Platform)

**Live URL:** https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/

> **Demo Environment Note:** The GitHub Pages deployment is a static site. It automatically loads built-in synthetic demo data (`DEMO_INCIDENTS` and `DEMO_EVENTS`) and runs client-side hunt filtering so you can demonstrate the full UI without configuring Firebase secrets. Server-side API routes (`/api/seed`, `/api/live-threats`, `/api/incidents/playbook`) require running `npm run dev` locally.

---

## 1. Left Navigation (11 Routes)
The **DETECTIVE** sidebar provides direct access to every screen:

1. **Command Center (`/`)**: Main SOC overview, active incidents, MITRE ATT&CK matrix, and Global Threat Radar.
2. **Incidents (`/incidents`)**: Filterable list of caught break-ins and active cases.
3. **Threat Hunting (`/hunt`)**: Cross-log entity search by User, IP, Device, or Process.
4. **Event Explorer (`/events`)**: Normalized security event log stream with severity and type filters.
5. **Detection Rules (`/rules`)**: 15 active MITRE ATT&CK detection rules (`RUL-01`–`RUL-15`).
6. **Investigation Runs (`/runs`)**: Execution history of the 6-stage autonomous pipeline.
7. **Threat Intelligence (`/intel`)**: External indicators (CISA KEV, Abuse.ch Feodo) separated from internal telemetry.
8. **Entities (`/entities`)**: Observed users, IP addresses, devices, and processes.
9. **Reports (`/reports`)**: Exportable incident dossiers (PDF/Print) and JSON evidence downloads.
10. **Data Sources (`/sources`)**: Connected telemetry sources and runtime status.
11. **Settings (`/settings`)**: Correlation time window, risk threshold, and demo mode controls.

---

## 2. Recommended Mentor Walkthrough

1. **Start at Command Center (`/`)**: Show the active demo case and overall threat posture.
2. **Open Incidents (`/incidents`) → Click `demo-incident` (`/incidents/demo-incident`)**: Walk through the triggering event, lateral movement graph, deterministic risk score (`94/100`), plain-English AI dossier, and **Export Forensic PDF**.
3. **Open Threat Hunting (`/hunt`)**: Click a Quick Clue (`alex.morgan`, `185.88.92.1`, `CORP-LAP-02`) to show correlated events and connected entities.
4. **Open Investigation Runs (`/runs`) & Detection Rules (`/rules`)**: Show the 6-stage pipeline execution (`128 ms`) and all 15 MITRE ATT&CK rules.
5. **Open Reports (`/reports`)**: Demonstrate JSON evidence export and printable forensic dossiers.

---

## 3. Running Locally (Full Backend + Firestore Mode)
```bash
npm install
npm run dev
# Open http://localhost:3000
```
