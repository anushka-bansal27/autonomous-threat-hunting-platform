# UI/UX Specification — Autonomous Cyber Threat Hunting Platform

## Visual System
- **Theme**: Near-black (`#07090D`) and charcoal (`#0D1117`) surfaces with crisp `1px` borders (`#161B22`) and hard neubrutalist shadows.
- **Accents**: Cyan (`#00F0FF`) for active navigation and hunting actions; Acid Green (`#39FF14`) for live/verified states; Amber/Red for High/Critical severity.
- **Typography**: Monospace for IPs, timestamps, event IDs, and MITRE technique IDs; high-contrast sans-serif for narrative dossiers.

## Primary Screens
1. **Command Center (`/`)**: Active incidents, severity distribution, MITRE ATT&CK matrix, and Global Threat Radar.
2. **Incident Investigation (`/incidents/[id]`)**: Triggering event, 4-node lateral movement graph, deterministic risk breakdown, plain-English AI dossier, 5-step SOAR playbook, and forensic PDF export.
3. **Event Explorer (`/events`)**: Filterable normalized security event table.
4. **Threat Hunting (`/hunt`)**: Entity-based hunt queries (user, IP, host, process).
5. **Detection Rules & Audit (`/rules`)**: 15 active MITRE ATT&CK rules (`RUL-01`–`RUL-15`) and investigation run audit trail.
