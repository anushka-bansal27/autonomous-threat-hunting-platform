# How to Use the Live Website (Mentor Demo Guide)

**Live Website:** https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/  
**Project Repo:** https://github.com/anushka-bansal27/autonomous-threat-hunting-platform

> **Good to know:** This live website runs in **Demo Mode** so you can open and present it right away without any login or setup. It comes pre-loaded with a realistic break-in story, security logs, and search tools.

---

## 1. Quick Navigation Menu (Left Sidebar)

Every page has a simple icon bar on the left side. Here is what each button opens:

| Icon | Page Name | What It Shows (In Simple Words) | Direct Link |
| :--- | :--- | :--- | :--- |
| **◱** | **Command Center** | The main home screen with an overview of all threats and alerts | [Open Home](https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/) |
| **⚠** | **Threats & Incidents** | Caught break-in cases, sorted by how dangerous they are | [Open Cases](https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/incidents) |
| **≡** | **Live Security Feed** | A live-style list of all logins, network connections, and programs | [Open Logs](https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/events) |
| **⌖** | **Detective Search** | A search tool to trace any person, IP address, or computer | [Open Search](https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/hunt) |
| **⚙** | **Tripwires & Proof** | The 15 security rules the system uses to catch hackers | [Open Rules](https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/rules) |

---

## 2. 3-Minute Mentor Presentation Script (Click-by-Click)

Follow these 5 steps in order when presenting to your mentor:

### Step 1: Start at the Home Screen (Command Center)
- **Open:** https://anushka-bansal27.github.io/autonomous-threat-hunting-platform/
- **What to say:** *"This is the main security dashboard. Instead of forcing a human to read thousands of raw logs, the system automatically watches for suspicious behavior and groups related clues into clear cases."*

### Step 2: Open the Caught Break-In Case
- **Click:** The **⚠ Threats & Incidents** icon on the left sidebar.
- **Filter Options:** You can filter cases using the top buttons: **ALL CASES**, **NEEDS ATTENTION**, **LOCKED DOWN**, or **RESOLVED**, or type in the search box.
- **Click:** **`Account Compromise & Lateral Exfiltration — alex.morgan`** to open the full investigation page.

### Step 3: Walk Through the Investigation Page
Show your mentor how the system explains the attack in plain English:
1. **Risk Score & Severity:** Shows a `0–100` danger score and why the case is marked **CRITICAL**.
2. **Visual Attack Path:** A step-by-step diagram showing how the attacker got in (*External Hacker IP → Compromised Account → Company Laptop → Data Theft Destination*).
3. **Plain-English Summary:** Explains what happened without confusing jargon—failed logins from `185.88.92.1`, a successful login for `alex.morgan`, a suspicious PowerShell script, and a `142 MB` file transfer out of the company.
4. **Recommended Next Steps:** Clear checklist for a security analyst (lock the account, isolate the laptop, block the attacker's IP).
5. **Export Buttons:**
   - **Download Plain-English Report:** Saves a readable text report.
   - **Export Forensic PDF:** Opens the print-to-PDF view for official submission.

### Step 4: Show the Raw Evidence (Live Security Feed)
- **Click:** The **≡ Live Security Feed** icon on the left sidebar.
- **Options you can demonstrate:**
  - Click **CRITICAL**, **HIGH**, **MEDIUM**, or **LOW** to filter by danger level.
  - Type `alex.morgan` or `185.88.92.1` in the search box to find specific activity.
  - Click any row to open its full details.

### Step 5: Run a Live Search (Detective Search)
- **Click:** The **⌖ Detective Search** icon on the left sidebar.
- **Options you can demonstrate:**
  - Click any **Quick Clue** button at the top (for example, `alex.morgan (User)` or `185.88.92.1 (External Hacker)`).
  - Or choose a target type (**Person / User Account**, **Internet Address (IP)**, **Computer / Device**, or **Program / Script**), type a name, and click **RUN DETECTIVE SEARCH**.
- **What to say:** *"In one click, the detective pulls every login, script, and network connection linked to that person or IP."*

### Step 6: Show the 15 Security Rules (Tripwires & Proof)
- **Click:** The **⚙ Tripwires & Proof** icon on the left sidebar.
- **What to say:** *"These are the 15 built-in detection rules (mapped to MITRE ATT&CK) that automatically catch brute-force logins, port scans, data theft, and suspicious scripts."*

---

## 3. Demo Mode vs. Full Local Mode

| Feature | Live Website (GitHub Pages) | Local Computer (`npm run dev`) |
| :--- | :--- | :--- |
| **Setup Needed** | None — works immediately in any browser | Run `npm install` then `npm run dev` |
| **Data Source** | Built-in demo dataset (always populated) | Live Google Firestore database |
| **Search & Filters** | Works 100% (client-side) | Works 100% (server + database) |
| **PDF & Report Export** | Works 100% | Works 100% |
| **Live CISA Feeds & SOAR API** | Demo view only | Full backend API execution |
