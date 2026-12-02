# Data Model (Firestore Collections)

- **`events`**: `{ id, timestamp, event_type, severity, source_ip, destination_ip, user, device, process, action, metadata }`
- **`incidents`**: `{ id, title, severity, risk_score, status, created_at, triggering_event_id, affected_entities, timeline_event_ids, ai_summary, playbook_results }`
- **`investigation_runs`**: `{ id, trigger_event_id, status, started_at, completed_at, examined_count, incident_id, duration_ms }`
