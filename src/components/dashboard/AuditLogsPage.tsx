import { useState, useEffect } from "react";
import { Search, Download, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

interface AuditLog {
  id: string;
  event: string;
  details: string | null;
  ip_address: string | null;
  severity: string;
  created_at: string;
  user_id: string | null;
}

export const AuditLogsPage = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(100);
      if (data) setLogs(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered = logs.filter((log) => {
    const matchesSearch = log.event.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || log.severity === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Audit Logs</h1>
          <p className="text-sm text-muted-foreground mt-1">Tamper-proof security event logging</p>
        </div>
        <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export</Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-background/50" />
        </div>
        <div className="flex gap-1">
          {["all", "info", "warning", "critical"].map((f) => (
            <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)} className="capitalize">{f}</Button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading logs...</div>
      ) : filtered.length === 0 ? (
        <div className="glass-card text-center py-12 text-muted-foreground">No audit logs yet. Actions will be recorded here.</div>
      ) : (
        <div className="glass-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/20">
                  <th className="text-left p-3 font-semibold">Timestamp</th>
                  <th className="text-left p-3 font-semibold">Event</th>
                  <th className="text-left p-3 font-semibold">Details</th>
                  <th className="text-left p-3 font-semibold">Severity</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((log) => (
                  <tr key={log.id} className="border-b last:border-0 hover:bg-muted/10 vault-transition">
                    <td className="p-3 font-mono text-xs whitespace-nowrap flex items-center gap-1">
                      <Clock className="h-3 w-3" />{new Date(log.created_at).toLocaleString()}
                    </td>
                    <td className="p-3 font-medium">{log.event}</td>
                    <td className="p-3 text-muted-foreground">{log.details || "—"}</td>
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
      )}
    </div>
  );
};
