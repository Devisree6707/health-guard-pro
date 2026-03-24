import { useState } from "react";
import { Search, Filter, Download, Shield, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const logs = [
  { id: "LOG-001", timestamp: "2026-03-13 14:32:01", event: "Authentication Success", user: "admin@securemed.com", ip: "10.0.1.45", severity: "info" as const },
  { id: "LOG-002", timestamp: "2026-03-13 14:28:15", event: "SQL Injection Blocked", user: "Unknown", ip: "203.0.113.42", severity: "critical" as const },
  { id: "LOG-003", timestamp: "2026-03-13 14:25:33", event: "Patient Record Accessed", user: "doctor@securemed.com", ip: "10.0.1.52", severity: "info" as const },
  { id: "LOG-004", timestamp: "2026-03-13 14:20:10", event: "Brute Force Attempt Blocked", user: "Unknown", ip: "198.51.100.73", severity: "critical" as const },
  { id: "LOG-005", timestamp: "2026-03-13 14:15:44", event: "MFA Verification Success", user: "nurse@securemed.com", ip: "10.0.1.61", severity: "info" as const },
  { id: "LOG-006", timestamp: "2026-03-13 14:10:22", event: "XSS Payload Detected & Blocked", user: "Unknown", ip: "192.0.2.88", severity: "critical" as const },
  { id: "LOG-007", timestamp: "2026-03-13 14:05:18", event: "Password Changed", user: "patient@securemed.com", ip: "10.0.1.33", severity: "warning" as const },
  { id: "LOG-008", timestamp: "2026-03-13 14:00:05", event: "Session Expired & Terminated", user: "doctor@securemed.com", ip: "10.0.1.52", severity: "info" as const },
  { id: "LOG-009", timestamp: "2026-03-13 13:55:30", event: "CSRF Token Mismatch", user: "Unknown", ip: "203.0.113.99", severity: "critical" as const },
  { id: "LOG-010", timestamp: "2026-03-13 13:50:12", event: "Rate Limit Exceeded", user: "Unknown", ip: "198.51.100.15", severity: "warning" as const },
];

export const AuditLogsPage = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const filtered = logs.filter((log) => {
    const matchesSearch = log.event.toLowerCase().includes(search.toLowerCase()) || log.user.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || log.severity === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Audit Logs</h1>
          <p className="text-sm text-muted-foreground mt-1">Tamper-proof security event logging (SIEM integrated)</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />Export
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <div className="flex gap-1">
          {["all", "info", "warning", "critical"].map((f) => (
            <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)} className="capitalize">
              {f}
            </Button>
          ))}
        </div>
      </div>

      <div className="data-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-semibold">Timestamp</th>
                <th className="text-left p-3 font-semibold">Event</th>
                <th className="text-left p-3 font-semibold">User</th>
                <th className="text-left p-3 font-semibold">IP Address</th>
                <th className="text-left p-3 font-semibold">Severity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b last:border-0 hover:bg-muted/20 vault-transition">
                  <td className="p-3 font-mono text-xs whitespace-nowrap">{log.timestamp}</td>
                  <td className="p-3 font-medium">{log.event}</td>
                  <td className="p-3 text-muted-foreground">{log.user}</td>
                  <td className="p-3 font-mono text-xs">{log.ip}</td>
                  <td className="p-3">
                    <span className={
                      log.severity === "critical" ? "security-badge-danger" :
                      log.severity === "warning" ? "security-badge-warning" : "security-badge-success"
                    }>{log.severity}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
