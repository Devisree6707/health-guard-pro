import { Shield, CheckCircle2, Lock, Code, Server, Key, Activity, Database, Globe, AlertTriangle } from "lucide-react";

const owaspDetails = [
  {
    id: "A01", name: "Broken Access Control", icon: Lock, status: "protected",
    implementations: [
      "Role-Based Access Control (RBAC) with Admin, Doctor, Nurse, Patient roles",
      "Server-side session validation on every request",
      "Path traversal prevention with input normalization",
      "CORS policy restricting origins to trusted domains",
      "Deny by default — resources inaccessible unless explicitly permitted",
    ],
  },
  {
    id: "A02", name: "Cryptographic Failures", icon: Key, status: "protected",
    implementations: [
      "AES-256 encryption for all data at rest",
      "TLS 1.3 enforced for data in transit (HSTS preloaded)",
      "bcrypt password hashing with salt (cost factor 12)",
      "No sensitive data in URLs, logs, or error messages",
      "Secure key management with HSM-backed key rotation",
    ],
  },
  {
    id: "A03", name: "Injection", icon: Code, status: "protected",
    implementations: [
      "Parameterized queries for all database operations",
      "Input sanitization and validation on all endpoints",
      "Content Security Policy (CSP) preventing inline scripts",
      "Output encoding for HTML, JS, URL, and CSS contexts",
      "WAF rules blocking common injection patterns",
    ],
  },
  {
    id: "A04", name: "Insecure Design", icon: Shield, status: "protected",
    implementations: [
      "Threat modeling during design phase (STRIDE methodology)",
      "Secure development lifecycle (SSDLC) followed",
      "Defense in depth — multiple layers of security controls",
      "Business logic validation on server side",
      "Rate limiting on all authentication endpoints",
    ],
  },
  {
    id: "A05", name: "Security Misconfiguration", icon: Server, status: "protected",
    implementations: [
      "Automated hardening scripts for all server configs",
      "No default credentials or unnecessary services",
      "Security headers enforced (HSTS, CSP, X-Frame-Options)",
      "Error handling returns generic messages only",
      "Regular configuration audits and drift detection",
    ],
  },
  {
    id: "A06", name: "Vulnerable Components", icon: Database, status: "protected",
    implementations: [
      "Automated dependency scanning (SCA) in CI/CD pipeline",
      "CVE monitoring with real-time alerts",
      "No components with known critical vulnerabilities",
      "Software Bill of Materials (SBOM) maintained",
      "Automated patch management with rollback capability",
    ],
  },
  {
    id: "A07", name: "Authentication Failures", icon: Key, status: "protected",
    implementations: [
      "Multi-Factor Authentication (MFA) with TOTP",
      "Account lockout after 5 failed attempts",
      "Progressive delay on authentication failures",
      "Secure session tokens with HttpOnly/Secure/SameSite flags",
      "Password policy: 12+ chars, complexity, no common passwords",
    ],
  },
  {
    id: "A08", name: "Software Integrity Failures", icon: Shield, status: "protected",
    implementations: [
      "Subresource Integrity (SRI) for all external resources",
      "Signed CI/CD pipeline with integrity verification",
      "Code signing and artifact verification",
      "Immutable infrastructure deployments",
      "Dependency lock files with hash verification",
    ],
  },
  {
    id: "A09", name: "Logging & Monitoring Failures", icon: Activity, status: "protected",
    implementations: [
      "Centralized SIEM with real-time alert correlation",
      "Tamper-proof audit logs with cryptographic chaining",
      "All auth events, access, and modifications logged",
      "Automated anomaly detection with ML-based UEBA",
      "24/7 SOC monitoring with incident response playbooks",
    ],
  },
  {
    id: "A10", name: "Server-Side Request Forgery", icon: Globe, status: "protected",
    implementations: [
      "URL allowlisting for all outbound server requests",
      "Network segmentation preventing internal service access",
      "DNS resolution validation against internal ranges",
      "Egress filtering at network and application layers",
      "Input validation for all URL parameters",
    ],
  },
];

export const OWASPPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">OWASP Top 10 Compliance</h1>
        <p className="text-sm text-muted-foreground mt-1">Detailed security implementation for each OWASP category</p>
      </div>

      <div className="space-y-4">
        {owaspDetails.map((item) => (
          <div key={item.id} className="data-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-success/10">
                <item.icon className="h-5 w-5 text-success" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold font-mono text-secondary">{item.id}</span>
                  <h3 className="font-display font-semibold">{item.name}</h3>
                </div>
              </div>
              <span className="security-badge-success">Protected</span>
            </div>
            <ul className="space-y-2 ml-2">
              {item.implementations.map((impl, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span>{impl}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
