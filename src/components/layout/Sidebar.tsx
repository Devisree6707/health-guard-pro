import { useState } from "react";
import {
  LayoutDashboard, Users, FileText, Shield, Activity, Settings, LogOut,
  ChevronLeft, ChevronRight, Lock, AlertTriangle, Database, Monitor, CalendarDays
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  role: string;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const allNavItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "patients", label: "Patient Records", icon: Users, roles: ["admin", "doctor", "nurse"] },
  { id: "records", label: "Medical Records", icon: FileText, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "appointments", label: "Appointments", icon: CalendarDays, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "security", label: "Security Center", icon: Shield, roles: ["admin"] },
  { id: "audit", label: "Audit Logs", icon: Activity, roles: ["admin"] },
  { id: "pentest", label: "Pen Test Results", icon: AlertTriangle, roles: ["admin"] },
  { id: "owasp", label: "OWASP Compliance", icon: Lock, roles: ["admin"] },
  { id: "infrastructure", label: "Infrastructure", icon: Database, roles: ["admin"] },
  { id: "sessions", label: "Active Sessions", icon: Monitor, roles: ["admin"] },
  { id: "settings", label: "Settings", icon: Settings, roles: ["admin", "doctor", "nurse", "patient"] },
];

export const Sidebar = ({ role, currentPage, onNavigate, onLogout }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const navItems = allNavItems.filter((item) => item.roles.includes(role));

  return (
    <aside className={cn(
      "h-screen bg-sidebar flex flex-col vault-transition border-r border-sidebar-border",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-sidebar-primary shrink-0">
          <Shield className="h-4 w-4 text-sidebar-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h2 className="font-display font-bold text-sm text-sidebar-foreground">SecureMed</h2>
            <p className="text-xs text-sidebar-muted capitalize">{role} Panel</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm vault-transition",
              currentPage === item.id
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-sidebar-border space-y-0.5">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent/50 vault-transition"
        >
          {collapsed ? <ChevronRight className="h-4 w-4 shrink-0" /> : <ChevronLeft className="h-4 w-4 shrink-0" />}
          {!collapsed && <span>Collapse</span>}
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 vault-transition"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};
