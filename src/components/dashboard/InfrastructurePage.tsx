import { Server, Database, Shield, Globe, CheckCircle2, Activity } from "lucide-react";

const infrastructure = [
  { name: "Web Application Firewall (WAF)", status: "active", type: "Security", uptime: "99.99%" },
  { name: "Load Balancer (L7)", status: "active", type: "Network", uptime: "99.99%" },
  { name: "PostgreSQL (Primary)", status: "active", type: "Database", uptime: "99.98%" },
  { name: "PostgreSQL (Replica)", status: "active", type: "Database", uptime: "99.97%" },
  { name: "Redis Cache", status: "active", type: "Cache", uptime: "99.99%" },
  { name: "TLS Termination Proxy", status: "active", type: "Security", uptime: "99.99%" },
  { name: "SIEM Log Aggregator", status: "active", type: "Monitoring", uptime: "99.95%" },
  { name: "IDS/IPS Gateway", status: "active", type: "Security", uptime: "99.98%" },
];

const securityHeaders = [
  { header: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  { header: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
  { header: "X-Frame-Options", value: "DENY" },
  { header: "X-Content-Type-Options", value: "nosniff" },
  { header: "X-XSS-Protection", value: "1; mode=block" },
  { header: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { header: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

export const InfrastructurePage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Infrastructure</h1>
        <p className="text-sm text-muted-foreground mt-1">System components and security configuration</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {infrastructure.map((item) => (
          <div key={item.name} className="data-card flex items-center gap-4">
            <div className="p-2 rounded-lg bg-success/10">
              {item.type === "Database" ? <Database className="h-5 w-5 text-success" /> :
               item.type === "Security" ? <Shield className="h-5 w-5 text-success" /> :
               item.type === "Network" ? <Globe className="h-5 w-5 text-success" /> :
               item.type === "Monitoring" ? <Activity className="h-5 w-5 text-success" /> :
               <Server className="h-5 w-5 text-success" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.type} • Uptime: {item.uptime}</p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </div>
        ))}
      </div>

      <div className="data-card">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-secondary" />
          <h3 className="font-display font-semibold">Security Headers</h3>
        </div>
        <div className="space-y-2">
          {securityHeaders.map((h) => (
            <div key={h.header} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 p-3 rounded-lg bg-muted/30">
              <span className="text-sm font-semibold min-w-[240px]">{h.header}</span>
              <code className="text-xs text-muted-foreground font-mono break-all">{h.value}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
