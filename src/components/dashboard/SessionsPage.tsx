import { Monitor, Smartphone, Globe, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const sessions = [
  { id: 1, device: "Chrome / macOS", type: "desktop", ip: "10.0.1.45", location: "New York, US", lastActive: "Active now", current: true },
  { id: 2, device: "Safari / iOS 19", type: "mobile", ip: "10.0.1.82", location: "New York, US", lastActive: "5 min ago", current: false },
  { id: 3, device: "Firefox / Windows", type: "desktop", ip: "10.0.2.33", location: "Chicago, US", lastActive: "1 hour ago", current: false },
  { id: 4, device: "Chrome / Android", type: "mobile", ip: "10.0.3.15", location: "Los Angeles, US", lastActive: "3 hours ago", current: false },
];

export const SessionsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Active Sessions</h1>
          <p className="text-sm text-muted-foreground mt-1">Secure session management with encrypted tokens</p>
        </div>
        <Button variant="destructive" size="sm">Revoke All</Button>
      </div>

      <div className="grid gap-4">
        {sessions.map((session) => (
          <div key={session.id} className={`data-card flex items-center gap-4 ${session.current ? "ring-1 ring-success/30" : ""}`}>
            <div className="p-3 rounded-xl bg-muted shrink-0">
              {session.type === "desktop" ? <Monitor className="h-5 w-5 text-foreground" /> : <Smartphone className="h-5 w-5 text-foreground" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold">{session.device}</p>
                {session.current && <span className="security-badge-success">Current</span>}
              </div>
              <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{session.ip}</span>
                <span>{session.location}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{session.lastActive}</span>
              </div>
            </div>
            {!session.current && (
              <Button variant="outline" size="sm">Revoke</Button>
            )}
            <Shield className="h-4 w-4 text-success shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
