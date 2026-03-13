import { Shield, Users, FileText, AlertTriangle, Activity, Lock, CheckCircle2, Clock } from "lucide-react";

interface DashboardPageProps {
  role: string;
}

const adminStats = [
  { label: "Total Patients", value: "2,847", icon: Users, change: "+12%" },
  { label: "Active Records", value: "14,392", icon: FileText, change: "+8%" },
  { label: "Security Score", value: "98/100", icon: Shield, change: "+2" },
  { label: "Threats Blocked", value: "1,247", icon: AlertTriangle, change: "24h" },
];

const doctorStats = [
  { label: "My Patients", value: "142", icon: Users, change: "+3" },
  { label: "Records Updated", value: "38", icon: FileText, change: "today" },
  { label: "Appointments", value: "12", icon: Activity, change: "this week" },
  { label: "Pending Reviews", value: "7", icon: AlertTriangle, change: "urgent" },
];

const patientStats = [
  { label: "My Records", value: "3", icon: FileText, change: "updated" },
  { label: "Upcoming Visits", value: "1", icon: Activity, change: "Mar 20" },
  { label: "Prescriptions", value: "2", icon: Shield, change: "active" },
  { label: "Messages", value: "0", icon: Users, change: "new" },
];

const recentActivity = [
  { action: "Patient record accessed", user: "Dr. Sarah Chen", time: "2 min ago", status: "success" as const },
  { action: "Failed login attempt blocked", user: "Unknown IP: 192.168.x.x", time: "5 min ago", status: "danger" as const },
  { action: "MFA verification completed", user: "Nurse Johnson", time: "12 min ago", status: "success" as const },
  { action: "Password policy updated", user: "Admin", time: "1 hour ago", status: "warning" as const },
  { action: "New patient registered", user: "Dr. Patel", time: "2 hours ago", status: "success" as const },
  { action: "SQL injection attempt blocked", user: "WAF Firewall", time: "3 hours ago", status: "danger" as const },
];

const securityChecks = [
  { name: "HTTPS/TLS 1.3", status: true },
  { name: "RBAC Enforced", status: true },
  { name: "Password Hashing (bcrypt)", status: true },
  { name: "SQL Injection Protection", status: true },
  { name: "XSS Protection", status: true },
  { name: "Session Encryption", status: true },
  { name: "Input Validation", status: true },
  { name: "WAF Active", status: true },
  { name: "Audit Logging", status: true },
  { name: "Rate Limiting", status: true },
];

export const DashboardPage = ({ role }: DashboardPageProps) => {
  const stats = role === "patient" ? patientStats : role === "doctor" ? doctorStats : adminStats;
  const greeting = role === "patient"
    ? "Your health overview"
    : role === "doctor"
    ? "Your practice overview"
    : role === "nurse"
    ? "Ward overview"
    : "System overview and security status";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">
          {role === "patient" ? "My Dashboard" : "Dashboard"}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{greeting}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="data-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-display font-bold mt-1">{stat.value}</p>
              </div>
              <div className="p-2 rounded-lg bg-secondary/10">
                <stat.icon className="h-5 w-5 text-secondary" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              <span className="text-success font-medium">{stat.change}</span> from last period
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 data-card">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-secondary" />
            <h3 className="font-display font-semibold">Recent Activity</h3>
          </div>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${
                  item.status === "success" ? "bg-success" : item.status === "danger" ? "bg-destructive" : "bg-warning"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.action}</p>
                  <p className="text-xs text-muted-foreground">{item.user}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                  <Clock className="h-3 w-3" />{item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Status */}
        {role === "admin" && (
          <div className="data-card">
            <div className="flex items-center gap-2 mb-4">
              <Lock className="h-5 w-5 text-secondary" />
              <h3 className="font-display font-semibold">Security Status</h3>
            </div>
            <div className="space-y-2">
              {securityChecks.map((check) => (
                <div key={check.name} className="flex items-center justify-between py-1.5">
                  <span className="text-sm">{check.name}</span>
                  <CheckCircle2 className="h-4 w-4 text-success" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
