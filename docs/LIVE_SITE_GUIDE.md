# Mentor Presentation & Live Site Guide — DETECTIVE

**Live Site:** https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/

> **Demo Environment Notice:** On GitHub Pages (static hosting), DETECTIVE automatically loads a coherent synthetic security dataset (`DEMO_EVENTS`, `DEMO_INCIDENTS`, `DEMO_RUNS`) so every screen, search, risk score, behavioral anomaly score, and simulated SOAR playbook works out of the box without exposing credentials.

---

## 1. What DETECTIVE Does (1-Sentence Pitch)
Instead of stopping at a single alert like *"Suspicious login detected"*, **DETECTIVE** follows a 5-stage workflow:

**DETECT → HUNT → CORRELATE → ASSESS → EXPLAIN**

It connects scattered clues across logins, scripts, and network connections into one timeline, scores the risk (`0–100`), computes a supporting behavioral anomaly score, and explains what happened in plain English with recommended analyst checks.

---

## 2. All 11 Navigation Screens (Left Sidebar)
1. **Command Center (`/`)**: Main operations overview with 6 live counters, threat source distribution, clickable severity breakdown, 6-stage investigation pipeline, active incidents, and recent activity timeline.
2. **Incidents (`/incidents`)**: Filterable list of all caught break-in cases (`demo-incident`, `INC-000783`, `INC-000782`).
3. **Threat Hunting (`/hunt`)**: Cross-log entity search with clickable Quick Clues (`alex.morgan`, `185.88.92.1`, `CORP-LAP-02`).
4. **Event Explorer (`/events`)**: Filterable security log table with detail drawer inspection.
5. **Detection Rules (`/rules`)**: All 15 implemented MITRE ATT&CK rules (`RUL-01`–`RUL-15`) and audit trail.
6. **Investigation Runs (`/runs`)**: Stage-by-stage execution history (`Trigger received → AI explanation generated`).
7. **Threat Intelligence (`/intel`)**: Synthetic demo watchlist vs. public CISA KEV / Abuse.ch reference feeds.
8. **Entities (`/entities`)**: Every user, IP, device, and process observed in logs with one-click pivot to Threat Hunting.
9. **Reports (`/reports`)**: One-click JSON and CSV evidence downloads plus printable incident briefings.
10. **Data Sources (`/sources`)**: Transparent status of synthetic data, JSON file validator, Firestore, and feeds.
11. **Settings (`/settings`)**: Configurable correlation time window, risk threshold, and AI provider mode.

---

## 3. 3-Minute Professor Demo Script
1. **Start at Command Center (`/`)**: Point out the **Active Incidents (3)**, **Threat Source Distribution**, **Severity Breakdown**, and the **DETECT → HUNT → CORRELATE → ASSESS → EXPLAIN** strip at the bottom.
2. **Open the Main Case (`/incidents/demo-incident`)**: Click **`Possible Account Compromise — alex.morgan`**.
   - Show how 5 separate events (2 failed SSH logins → 1 successful login → PowerShell execution → 142 MB upload) were grouped into one incident.
   - Highlight the **Behavioral Anomaly Score** (supporting evidence, not proof of maliciousness), the **0–100 Risk Score**, the **Lateral Movement Graph**, and the **Plain-English AI Report**.
   - Click **RUN 5-STEP SOAR PLAYBOOK** to demonstrate simulated automated containment, and **Export Forensic PDF** for printable evidence.
3. **Pivot to Threat Hunting (`/hunt`)**: Click `alex.morgan (User)` or `185.88.92.1` to show instant cross-log clue correlation.
4. **Show Supporting Depth**: Briefly click **Investigation Runs (`/runs`)**, **Entities (`/entities`)**, and **Reports (`/reports`)**.

---

## 4. Running Locally with Live Firestore & API Routes
```bash
npm install
npm run dev
# Open http://localhost:3000
```
