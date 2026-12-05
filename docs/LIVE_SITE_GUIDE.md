# Live Site User Guide — Autonomous Cyber Threat Hunting Platform

**Live URL:** https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/

> **Note:** The GitHub Pages deployment is a static site. It automatically loads built-in demo data (`DEMO_INCIDENTS` and `DEMO_EVENTS`) and runs client-side hunt filtering so you can explore the full UI without configuring Firebase secrets. Server-side API routes (`/api/seed`, `/api/live-threats`, `/api/incidents/playbook`) require running `npm run dev` locally.

---

## 1. Navigation Rail (Left Sidebar)
Use the icon rail on the left to switch between the five primary screens:
- **Command Center (`/`)**: Main dashboard overview.
- **Threats & Incidents (`/incidents`)**: List of detected break-in cases.
- **Live Security Feed (`/events`)**: Normalized security event log stream.
- **Detective Search (`/hunt`)**: Cross-log entity search by user, IP, device, or process.
- **Tripwires & Proof (`/rules`)**: Active MITRE ATT&CK detection rules (`RUL-01`–`RUL-15`) and audit view.

---

## 2. Step-by-Step Walkthrough on the Live Site

### Step 1: Command Center (`/`)
Open `https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/` to view the main SOC overview, severity distribution, and navigation into active cases.

### Step 2: Threats & Incidents (`/incidents`)
1. Click the **Threats & Incidents** icon (`⚠`) in the left rail.
2. Use the status filters (**ALL CASES**, **NEEDS ATTENTION**, **LOCKED DOWN**, **RESOLVED**) or the search bar to filter cases.
3. Click on **`Account Compromise & Lateral Exfiltration — alex.morgan`** (`demo-incident`) to open the full investigation view (`/incidents/demo-incident`).

### Step 3: Incident Investigation (`/incidents/demo-incident`)
Inspect:
- **Incident Header**: Severity, risk score (`0–100`), status, and affected entities (`alex.morgan`, `185.88.92.1`, `194.26.29.112`, `CORP-LAP-02`).
- **Lateral Movement Graph & Timeline**: How failed SSH logins led to a successful login, PowerShell execution, and outbound data transfer.
- **Plain-English AI Dossier & Recommended Checks**: Structured summary and analyst next steps.
- **Export**: Click **Download Plain-English Report** or **Export Forensic PDF** (`window.print()`).

### Step 4: Live Security Feed (`/events`)
1. Click the **Live Security Feed** icon (`≡`) in the left rail.
2. Filter by severity (**ALL**, **CRITICAL**, **HIGH**, **MEDIUM**, **LOW**, **INFO**), activity type, or search by IP/user/command.
3. Click any row to inspect its event details.

### Step 5: Detective Search (`/hunt`)
1. Click the **Detective Search** icon (`⌖`) in the left rail.
2. Click any **Quick Clue** (such as `alex.morgan (User)`, `185.88.92.1 (External Hacker)`, or `CORP-LAP-02 (Computer)`), or enter a custom target and click **RUN DETECTIVE SEARCH**.
3. View matching events and connected entities (`users`, `ips`, `devices`, `processes`).

### Step 6: Tripwires & Proof (`/rules`)
Click the **Tripwires & Proof** icon (`⚙`) in the left rail to inspect the 15 implemented MITRE ATT&CK detection rules (`RUL-01` through `RUL-15`).

---

## 3. Running Locally (Full Backend + Firestore Mode)
If you want live Firestore sync, `/api/seed`, `/api/live-threats`, and `/api/incidents/playbook`:
```bash
npm install
npm run dev
# Open http://localhost:3000
```
