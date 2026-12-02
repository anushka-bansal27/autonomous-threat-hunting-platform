import type { SecurityEvent, Severity } from "@/types";

export interface DetectionRule {
  id: string;
  name: string;
  description: string;
  severity: Severity;
  mitreTactic: string;
  mitreTechnique: string;
  evaluate: (events: SecurityEvent[]) => SecurityEvent | null;
}

export const rules: DetectionRule[] = [
  {
    id: "RUL-01",
    name: "BRUTE_FORCE_SUCCESS",
    description: "Multiple failed logins followed by a successful login within 5 minutes",
    severity: "CRITICAL",
    mitreTactic: "Credential Access",
    mitreTechnique: "T1110 (Brute Force)",
    evaluate: (events: SecurityEvent[]) => {
      const successEvents = events.filter(e => e.event_type === "LOGIN_SUCCESS");
      for (const success of successEvents) {
        const precedingFailures = events.filter(e => 
          e.event_type === "LOGIN_FAILED" && 
          e.user === success.user && 
          e.timestamp <= success.timestamp &&
          (success.timestamp.getTime() - e.timestamp.getTime()) < 5 * 60 * 1000 // within 5 mins
        );
        if (precedingFailures.length >= 2) {
          return success; 
        }
      }
      return null;
    }
  },
  {
    id: "RUL-02",
    name: "MASS_DATA_EXFILTRATION",
    description: "Abnormal volume outbound network data transfer exceeding baseline thresholds",
    severity: "CRITICAL",
    mitreTactic: "Exfiltration",
    mitreTechnique: "T1048 (Exfiltration Over Alternative Protocol)",
    evaluate: (events: SecurityEvent[]) => {
      for (const event of events) {
        if (
          event.event_type === "DATA_TRANSFER" || 
          event.action === "DATA_TRANSFER" ||
          (event.metadata?.bytes && Number(event.metadata.bytes) > 50000000)
        ) {
          return event;
        }
      }
      return null;
    }
  },
  {
    id: "RUL-03",
    name: "PRIVILEGE_ESCALATION_ANOMALY",
    description: "Unauthorized elevation of account privileges or shadow administrator assignment",
    severity: "HIGH",
    mitreTactic: "Privilege Escalation",
    mitreTechnique: "T1078 (Valid Accounts)",
    evaluate: (events: SecurityEvent[]) => {
      for (const event of events) {
        if (
          event.event_type === "PRIVILEGE_ESCALATION" ||
          event.event_type === "ROLE_ASSIGNMENT" ||
          (event.action && event.action.toLowerCase().includes("admin grant"))
        ) {
          return event;
        }
      }
      return null;
    }
  },
  {
    id: "RUL-04",
    name: "PORT_SCAN",
    description: "Rapid sequence of connection attempts across multiple ports within 60s",
    severity: "HIGH",
    mitreTactic: "Discovery",
    mitreTechnique: "T1046 (Network Service Discovery)",
    evaluate: (events: SecurityEvent[]) => {
      const connections = events.filter(e => e.event_type === "NETWORK_CONNECTION");
      const byIp: Record<string, SecurityEvent[]> = {};
      connections.forEach(c => {
        if (!c.source_ip) return;
        if (!byIp[c.source_ip]) byIp[c.source_ip] = [];
        byIp[c.source_ip].push(c);
      });
      for (const ip in byIp) {
        if (byIp[ip].length >= 5) { 
          const sorted = byIp[ip].sort((a,b) => a.timestamp.getTime() - b.timestamp.getTime());
          const timeSpan = sorted[sorted.length - 1].timestamp.getTime() - sorted[0].timestamp.getTime();
          if (timeSpan <= 60000) return sorted[sorted.length - 1]; // 5+ connections in 1 min
        }
      }
      return null;
    }
  },
  {
    id: "RUL-05",
    name: "SUSPICIOUS_PROCESS_NETWORK_ACTIVITY",
    description: "Execution of script interpreter (powershell/bash) followed by network egress",
    severity: "CRITICAL",
    mitreTactic: "Execution",
    mitreTechnique: "T1059.001 (Command and Scripting Interpreter)",
    evaluate: (events: SecurityEvent[]) => {
      const procs = events.filter(e => e.event_type === "PROCESS_EXECUTION" && e.process && (e.process.includes("powershell") || e.process.includes("cmd.exe") || e.process.includes("/bin/sh")));
      for (const p of procs) {
        const net = events.find(e => e.event_type === "NETWORK_CONNECTION" && e.source_ip === p.source_ip && e.timestamp >= p.timestamp);
        if (net) return net;
      }
      return null;
    }
  },
  {
    id: "RUL-06",
    name: "KERBEROASTING_TICKET_ANOMALY",
    description: "Abnormal volume of Kerberos TGS ticket requests (RC4 encryption) from a single host",
    severity: "HIGH",
    mitreTactic: "Credential Access",
    mitreTechnique: "T1558.003 (Kerberoasting)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        (e.event_type === "KERBEROS_TGS_REQ" || e.action?.toLowerCase().includes("kerberoast")) ||
        (e.metadata?.encryption === "RC4-HMAC" && e.event_type === "AUTH_TICKET")
      ) || null;
    }
  },
  {
    id: "RUL-07",
    name: "SCHEDULED_TASK_PERSISTENCE",
    description: "Creation or modification of scheduled tasks/cron jobs by non-administrative processes",
    severity: "HIGH",
    mitreTactic: "Persistence",
    mitreTechnique: "T1053.005 (Scheduled Task/Job)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "SCHEDULED_TASK_CREATED" ||
        (e.process && (e.process.includes("schtasks") || e.process.includes("crontab")) && e.action?.toLowerCase().includes("create"))
      ) || null;
    }
  },
  {
    id: "RUL-08",
    name: "PROCESS_HOLLOWING_INJECTION",
    description: "Suspicious memory allocation or thread injection into a legitimate signed binary",
    severity: "CRITICAL",
    mitreTactic: "Defense Evasion",
    mitreTechnique: "T1055.012 (Process Hollowing)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "PROCESS_INJECTION" ||
        e.action?.toLowerCase().includes("hollowing") ||
        e.action?.toLowerCase().includes("createremotethread")
      ) || null;
    }
  },
  {
    id: "RUL-09",
    name: "LSASS_MEMORY_DUMPING",
    description: "Unauthorized read access or memory dump attempt targeting LSASS credential store",
    severity: "CRITICAL",
    mitreTactic: "Credential Access",
    mitreTechnique: "T1003.001 (LSASS Memory)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "CREDENTIAL_DUMP" ||
        (e.process && (e.process.toLowerCase().includes("lsass") || e.process.toLowerCase().includes("mimikatz")))
      ) || null;
    }
  },
  {
    id: "RUL-10",
    name: "LATERAL_SMB_WMI_MOVEMENT",
    description: "Remote service execution or administrative share access via SMB/WMI across internal hosts",
    severity: "HIGH",
    mitreTactic: "Lateral Movement",
    mitreTechnique: "T1021.002 (SMB/Windows Admin Shares)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "LATERAL_MOVEMENT" ||
        (e.event_type === "NETWORK_CONNECTION" && (e.metadata?.port === 445 || e.metadata?.port === 135) && e.action?.toLowerCase().includes("admin$"))
      ) || null;
    }
  },
  {
    id: "RUL-11",
    name: "DNS_TUNNELING_BEACON",
    description: "High-entropy or abnormally long DNS TXT/A queries indicative of C2 tunneling",
    severity: "HIGH",
    mitreTactic: "Command and Control",
    mitreTechnique: "T1071.004 (Application Layer Protocol: DNS)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "DNS_TUNNELING" ||
        (e.event_type === "DNS_QUERY" && typeof e.metadata?.query_length === "number" && e.metadata.query_length > 60)
      ) || null;
    }
  },
  {
    id: "RUL-12",
    name: "DEFENSE_LOG_CLEARING",
    description: "Audit trail tampering or security event log clearing detected on endpoint",
    severity: "CRITICAL",
    mitreTactic: "Defense Evasion",
    mitreTechnique: "T1070.001 (Clear Windows Event Logs)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "LOG_CLEARED" ||
        (e.process && (e.process.includes("wevtutil") || e.process.includes("Clear-EventLog")))
      ) || null;
    }
  },
  {
    id: "RUL-13",
    name: "CLOUD_IAM_POLICY_TAMPERING",
    description: "Unauthorized modification of cloud IAM trust policies or service account permissions",
    severity: "HIGH",
    mitreTactic: "Persistence",
    mitreTechnique: "T1098 (Account Manipulation)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "IAM_POLICY_CHANGE" ||
        e.action?.toLowerCase().includes("attachrolepolicy")
      ) || null;
    }
  },
  {
    id: "RUL-14",
    name: "SHADOW_COPY_DELETION",
    description: "Volume shadow copy deletion via vssadmin or WMIC — strong ransomware precursor",
    severity: "CRITICAL",
    mitreTactic: "Impact",
    mitreTechnique: "T1490 (Inhibit System Recovery)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "SHADOW_COPY_DELETED" ||
        (e.process && e.process.toLowerCase().includes("vssadmin") && e.action?.toLowerCase().includes("delete"))
      ) || null;
    }
  },
  {
    id: "RUL-15",
    name: "C2_TOR_EXIT_COMMUNICATION",
    description: "Outbound socket connection to known Tor exit node or Abuse.ch Feodo C2 indicator",
    severity: "CRITICAL",
    mitreTactic: "Command and Control",
    mitreTechnique: "T1090.003 (Multi-hop Proxy)",
    evaluate: (events: SecurityEvent[]) => {
      return events.find(e =>
        e.event_type === "C2_BEACON" ||
        e.metadata?.threat_feed === "FEODO_TRACKER" ||
        e.metadata?.is_tor_exit === true
      ) || null;
    }
  }
];

export function runDetection(recentEvents: SecurityEvent[]): { rule: DetectionRule, triggerEvent: SecurityEvent } | null {
  for (const rule of rules) {
    const trigger = rule.evaluate(recentEvents);
    if (trigger) {
      return { rule, triggerEvent: trigger };
    }
  }
  return null;
}
