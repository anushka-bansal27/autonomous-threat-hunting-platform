# Product Requirements Document (PRD) — Autonomous Cyber Threat Hunting Platform

## 1. Overview
The **Autonomous Cyber Threat Hunting Platform** is a defensive cybersecurity investigation assistant implementing the **Detect → Hunt → Correlate → Assess → Explain** workflow.

## 2. Implemented MVP Scope
- **Command Center (`/`)**: Real-time Firestore-synced overview of active incidents, severity distribution, MITRE ATT&CK kill-chain matrix, and global threat radar.
- **Incident Investigation (`/incidents/[id]`)**: Triggering event, correlated timeline, 4-node lateral movement topology graph, explainable 0–100 risk score, plain-English AI dossier, 5-step SOAR containment playbook, and forensic PDF/dossier export.
- **Event Explorer (`/events`)**: Normalized security event log table with filtering and detail inspection.
- **Threat Hunting (`/hunt`)**: Entity-based (user, IP, host, process) hunt queries across ingested telemetry.
- **Detection Rules & Audit (`/rules`)**: 15 active MITRE ATT&CK detection rules (`RUL-01` to `RUL-15`) and investigation run audit trail.

## 3. Non-Goals
- Not an enterprise SIEM or kernel-level EDR driver.
- Not a replacement for human SOC analysts; SOAR containment actions are simulated via API callbacks.
