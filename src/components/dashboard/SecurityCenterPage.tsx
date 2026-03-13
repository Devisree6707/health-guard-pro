import { Shield, AlertTriangle, CheckCircle2, XCircle, Activity, Globe, Lock, Server } from "lucide-react";

const owaspItems = [
  { id: 1, name: "Broken Access Control", status: "protected", detail: "RBAC enforced, session validation, path traversal blocked" },
  { id: 2, name: "Cryptographic Failures", status: "protected", detail: "AES-256, bcrypt password hashing, TLS 1.3, HSTS enabled" },
  { id: 3, name: "Injection Attacks", status: "protected", detail: "Parameterized queries, input sanitization, CSP headers" },
  { id: 4, name: "Insecure Design", status: "protected", detail: "Threat modeling, secure SDLC, defense in depth" },
  { id: 5, name: "Security Misconfiguration", status: "protected", detail: "Hardened configs, no defaults, security headers set" },
  { id: 6, name: "Vulnerable Components", status: "monitoring", detail: "Dependency scanning, automated CVE alerts, SCA active" },
  { id: 7, name: "Auth Failures", status: "protected", detail: "MFA enforced, rate limiting, account lockout, OTP" },
  { id: 8, name: "Software Integrity", status: "protected", detail: "SRI hashes, signed deployments, CI/CD hardened" },
  { id: 9, name: "Logging & Monitoring", status: "protected", detail: "Centralized SIEM, real-time alerts, tamper-proof logs" },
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

export const SecurityCenterPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Security Center</h1>
        <p className="text-sm text-muted-foreground mt-1">OWASP Top 10 compliance and cybersecurity implementation</p>
      </div>

      {/* Security Score */}
      <div className="data-card-elevated">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-success/10">
              <Shield className="h-8 w-8 text-success" />
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl">98<span className="text-lg text-muted-foreground">/100</span></h2>
              <p className="text-sm text-muted-foreground">Overall Security Score</p>
            </div>
          </div>
          <span className="security-badge-success">HIPAA Compliant</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
          {[
            { label: "HTTPS/TLS", icon: Globe, active: true },
            { label: "WAF Active", icon: Shield, active: true },
            { label: "RBAC", icon: Lock, active: true },
            { label: "SIEM", icon: Server, active: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-sm">
              <item.icon className="h-4 w-4 text-success" />
              <span>{item.label}</span>
              <CheckCircle2 className="h-3 w-3 text-success ml-auto" />
            </div>
          ))}
        </div>
      </div>

      {/* OWASP Top 10 */}
      <div className="data-card">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="h-5 w-5 text-secondary" />
          <h3 className="font-display font-semibold">OWASP Top 10 Compliance</h3>
        </div>
        <div className="space-y-2">
          {owaspItems.map((item) => (
            <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 vault-transition">
              {item.status === "protected" ? (
                <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">A{String(item.id).padStart(2, "0")}</span>
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
              </div>
              <span className={item.status === "protected" ? "security-badge-success" : "security-badge-warning"}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Firewall Rules */}
      <div className="data-card">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-secondary" />
          <h3 className="font-display font-semibold">Firewall Configuration</h3>
        </div>
        <div className="space-y-2">
          {firewallRules.map((rule, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div className="flex items-center gap-3">
                {rule.active ? (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                ) : (
                  <XCircle className="h-4 w-4 text-destructive" />
                )}
                <span className="text-sm">{rule.rule}</span>
              </div>
              <span className="text-xs text-muted-foreground">{rule.hits} hits</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
