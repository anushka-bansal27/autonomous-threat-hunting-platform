import type { SecurityEvent } from '@/types';

export interface AnomalyFeatureVector {
  failedLogins: number;
  uniqueIps: number;
  networkConnections: number;
  processExecutions: number;
  dataTransfers: number;
  offHoursEvents: number;
}

export interface AnomalyResult {
  score: number; // 0.00 to 1.00
  classification: 'ANOMALOUS' | 'NORMAL';
  confidenceLabel: string;
  features: AnomalyFeatureVector;
  explanation: string;
}

/**
 * Lightweight, deterministic Isolation-Forest-inspired behavioral outlier scorer.
 * Computes an anomaly score from structured event features.
 * Note: An anomaly score is supporting behavioral evidence, NOT proof of maliciousness.
 */
export function computeBehavioralAnomaly(events: SecurityEvent[]): AnomalyResult {
  const failedLogins = events.filter((e) => e.event_type === 'LOGIN_FAILED').length;
  const uniqueIps = new Set(
    events.flatMap((e) => [e.source_ip, e.destination_ip]).filter(Boolean)
  ).size;
  const networkConnections = events.filter((e) => e.event_type === 'NETWORK_CONNECTION').length;
  const processExecutions = events.filter((e) => e.event_type === 'PROCESS_EXECUTION').length;
  const dataTransfers = events.filter((e) => e.event_type === 'DATA_TRANSFER').length;
  const offHoursEvents = events.filter((e) => {
    const h = new Date(e.timestamp).getUTCHours();
    return h < 6 || h >= 21;
  }).length;

  // Weighted feature isolation distance (bounded 0.05 to 0.96)
  const raw =
    failedLogins * 0.14 +
    Math.max(0, uniqueIps - 1) * 0.12 +
    networkConnections * 0.06 +
    processExecutions * 0.15 +
    dataTransfers * 0.22 +
    offHoursEvents * 0.05;

  const score = Math.min(0.96, Math.max(0.05, Number(raw.toFixed(2))));
  const classification = score >= 0.55 ? 'ANOMALOUS' : 'NORMAL';

  const reasons: string[] = [];
  if (failedLogins >= 2) reasons.push(`${failedLogins} failed logins`);
  if (uniqueIps >= 2) reasons.push(`${uniqueIps} distinct IP addresses`);
  if (processExecutions >= 1) reasons.push(`${processExecutions} script/process executions`);
  if (dataTransfers >= 1) reasons.push(`${dataTransfers} large outbound data transfer`);
  if (networkConnections >= 3) reasons.push(`${networkConnections} rapid network connections`);

  return {
    score,
    classification,
    confidenceLabel: classification === 'ANOMALOUS' ? 'Statistical Outlier (Supporting Evidence)' : 'Within Baseline',
    features: {
      failedLogins,
      uniqueIps,
      networkConnections,
      processExecutions,
      dataTransfers,
      offHoursEvents,
    },
    explanation:
      reasons.length > 0
        ? `Behavioral deviation driven by ${reasons.join(', ')}. Treat as supporting evidence alongside correlated rules.`
        : 'Activity density and entity spread fall within normal baseline bounds.',
  };
}
