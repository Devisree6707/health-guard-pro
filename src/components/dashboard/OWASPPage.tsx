import { Shield, CheckCircle2, Lock, Code, Server, Key, Activity, Database, Globe } from "lucide-react";

const owaspDetails = [
  {
    id: "A01", name: "Broken Access Control", icon: Lock,
    implementations: [
      "Row Level Security (RLS) policies enforced at database level via Supabase",
      "Role-Based Access Control with Admin, Doctor, Nurse, Patient roles stored in separate table",
      "Server-side JWT session validation on every API request",
      "CORS policy restricting origins to trusted domains only",
      "Deny by default — all resources require explicit permission grants",
    ],
  },
  {
    id: "A02", name: "Cryptographic Failures", icon: Key,
    implementations: [
      "Argon2id password hashing (replaced bcrypt for quantum resistance)",
      "TLS 1.3 enforced for all data in transit with HSTS preloaded",
      "AES-256-GCM encryption for data at rest in PostgreSQL",
      "No sensitive data exposed in URLs, logs, or error messages",
      "Secure key management with automated rotation policies",
    ],
  },
  {
    id: "A03", name: "Injection", icon: Code,
    implementations: [
      "Parameterized queries via Supabase client SDK — no raw SQL",
      "Zod schema validation on all user inputs before processing",
      "Content Security Policy (CSP) preventing inline script execution",
      "Output encoding for HTML, JS, URL, and CSS contexts",
      "WAF rules actively blocking injection patterns",
    ],
  },
  {
    id: "A04", name: "Insecure Design", icon: Shield,
    implementations: [
      "STRIDE threat modeling applied during design phase",
      "Secure development lifecycle (SSDLC) with security reviews",
      "Defense in depth — multiple overlapping security layers",
      "Business logic validation enforced server-side via RLS",
      "Rate limiting on authentication and sensitive endpoints",
    ],
  },
  {
    id: "A05", name: "Security Misconfiguration", icon: Server,
    implementations: [
      "Automated hardening with infrastructure-as-code",
      "Zero default credentials — all accounts require strong passwords",
      "Security headers enforced: HSTS, CSP, X-Frame-Options, X-Content-Type",
      "Error handling returns generic messages — no stack traces exposed",
      "Regular configuration audits with automated drift detection",
    ],
  },
  {
    id: "A06", name: "Vulnerable Components", icon: Database,
    implementations: [
      "Automated dependency scanning (npm audit) in CI/CD pipeline",
      "Zero known high/critical CVEs verified via automated scans",
      "Software Bill of Materials (SBOM) maintained and auditable",
      "Automated patch management with version pinning and lock files",
      "Regular dependency updates with breaking change analysis",
    ],
  },
  {
    id: "A07", name: "Authentication Failures", icon: Key,
    implementations: [
      "Supabase Auth with server-side session management",
      "Progressive delay and lockout on authentication failures",
      "JWT tokens with HttpOnly/Secure/SameSite cookie attributes",
      "Password policy: 8+ chars minimum, breach database check",
      "Auto-refresh tokens with secure rotation mechanism",
    ],
  },
  {
    id: "A08", name: "Software Integrity Failures", icon: Shield,
    implementations: [
      "Subresource Integrity (SRI) for all external resources",
      "Lock files (bun.lock) with hash verification for dependencies",
      "Code review required for all changes before deployment",
      "Immutable deployment artifacts with versioning",
      "Supply chain security monitoring for all npm packages",
    ],
  },
  {
    id: "A09", name: "Logging & Monitoring Failures", icon: Activity,
    implementations: [
      "Real-time audit logging stored in PostgreSQL with RLS protection",
      "All authentication events, data access, and modifications logged",
      "Tamper-proof records — only admins can read, append-only writes",
      "Structured logging with severity levels for SIEM integration",
      "Anomaly detection alerting for suspicious access patterns",
    ],
  },
  {
    id: "A10", name: "Server-Side Request Forgery", icon: Globe,
    implementations: [
      "URL allowlisting for all outbound server requests",
      "Network segmentation preventing internal service access",
      "DNS resolution validation against internal IP ranges",
      "Egress filtering at network and application layers",
      "Zod validation for all URL input parameters",
    ],
  },
];

export const OWASPPage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-display font-bold">OWASP Top 10 Compliance</h1>
      <p className="text-sm text-muted-foreground mt-1">Detailed security implementation for each OWASP category</p>
    </div>
    <div className="space-y-4">
      {owaspDetails.map((item) => (
        <div key={item.id} className="glass-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-success/10">
              <item.icon className="h-5 w-5 text-success" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold font-mono text-primary">{item.id}</span>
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
