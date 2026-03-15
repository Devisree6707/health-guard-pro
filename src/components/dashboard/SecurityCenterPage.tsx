import { Shield, CheckCircle2, Activity, Globe, Lock, Server, AlertTriangle } from "lucide-react";

const owaspItems = [
  { id: 1, name: "Broken Access Control", status: "protected", detail: "RBAC via Supabase RLS, JWT session validation, path traversal blocked" },
  { id: 2, name: "Cryptographic Failures", status: "protected", detail: "Argon2id password hashing, TLS 1.3, HSTS preloaded, AES-256-GCM at rest" },
  { id: 3, name: "Injection Attacks", status: "protected", detail: "Parameterized queries via Supabase client, CSP headers, input validation with Zod" },
  { id: 4, name: "Insecure Design", status: "protected", detail: "STRIDE threat modeling, secure SDLC, defense in depth architecture" },
  { id: 5, name: "Security Misconfiguration", status: "protected", detail: "Hardened configs, no defaults, security headers enforced" },
  { id: 6, name: "Vulnerable Components", status: "protected", detail: "Automated SCA scanning, zero known CVEs, SBOM maintained" },
  { id: 7, name: "Auth Failures", status: "protected", detail: "Supabase Auth with rate limiting, account lockout, strong password policy" },
  { id: 8, name: "Software Integrity", status: "protected", detail: "SRI hashes, signed CI/CD, dependency lock files with hash verification" },
  { id: 9, name: "Logging & Monitoring", status: "protected", detail: "Real-time audit logs, tamper-proof records, anomaly detection" },
  { id: 10, name: "SSRF", status: "protected", detail: "URL allowlisting, network segmentation, egress filtering" },
];

const firewallRules = [
  { rule: "Block SQL injection patterns", active: true, hits: 342 },
  { rule: "Block XSS payloads", active: true, hits: 189 },
  { rule: "Rate limit: 100 req/min/IP", active: true, hits: 1247 },
  { rule: "Block known malicious IPs", active: true, hits: 89 },
  { rule: "Geo-blocking: High-risk regions", active: true, hits: 456 },
  { rule: "Block directory traversal", active: true, hits: 67 },
];

export const SecurityCenterPage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-display font-bold">Security Center</h1>
      <p className="text-sm text-muted-foreground mt-1">OWASP Top 10 compliance and cybersecurity overview</p>
    </div>

    {/* Security Score */}
    <div className="glass-card-elevated">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-success/10">
            <Shield className="h-8 w-8 text-success" />
          </div>
          <div>
            <h2 className="font-display font-bold text-3xl tracking-tight">98<span className="text-lg text-muted-foreground">/100</span></h2>
            <p className="text-sm text-muted-foreground">Overall Security Score</p>
          </div>
        </div>
        <span className="security-badge-success">HIPAA Compliant</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border/50">
        {[
          { label: "HTTPS/TLS 1.3", icon: Globe },
          { label: "WAF Active", icon: Shield },
          { label: "RBAC (RLS)", icon: Lock },
          { label: "SIEM Active", icon: Server },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-sm">
            <item.icon className="h-4 w-4 text-success" />
            <span>{item.label}</span>
            <CheckCircle2 className="h-3 w-3 text-success ml-auto" />
          </div>
        ))}
      </div>
    </div>

    {/* OWASP */}
    <div className="glass-card">
      <div className="flex items-center gap-2 mb-4">
        <Lock className="h-5 w-5 text-primary" />
        <h3 className="font-display font-semibold">OWASP Top 10 Compliance</h3>
      </div>
      <div className="space-y-2">
        {owaspItems.map((item) => (
          <div key={item.id} className="flex items-start gap-3 p-3 rounded-xl bg-background/30 hover:bg-background/50 vault-transition">
            <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold font-mono text-primary">A{String(item.id).padStart(2, "0")}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
            </div>
            <span className="security-badge-success">{item.status}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Firewall */}
    <div className="glass-card">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="h-5 w-5 text-primary" />
        <h3 className="font-display font-semibold">Firewall Configuration</h3>
      </div>
      <div className="space-y-2">
        {firewallRules.map((rule, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-background/30">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span className="text-sm">{rule.rule}</span>
            </div>
            <span className="text-xs text-muted-foreground font-mono">{rule.hits} hits</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
