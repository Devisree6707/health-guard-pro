import { useState } from "react";
import {
  LayoutDashboard, Users, FileText, Shield, Activity, Settings, LogOut,
  ChevronLeft, ChevronRight, Lock, AlertTriangle, Database, Monitor, UserCog,
  CalendarDays, Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NotificationBell } from "./NotificationBell";

interface SidebarProps {
  role: string;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userName?: string;
}

const allNavItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "appointments", label: "Appointments", icon: CalendarDays, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "patients", label: "Patient Records", icon: Users, roles: ["admin", "doctor", "nurse"] },
  { id: "records", label: "Medical Records", icon: FileText, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "notifications", label: "Notifications", icon: Bell, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "users", label: "User Management", icon: UserCog, roles: ["admin"] },
  { id: "security", label: "Security Center", icon: Shield, roles: ["admin"] },
  { id: "audit", label: "Audit Logs", icon: Activity, roles: ["admin"] },
  { id: "pentest", label: "Pen Test Results", icon: AlertTriangle, roles: ["admin"] },
  { id: "owasp", label: "OWASP Compliance", icon: Lock, roles: ["admin"] },
  { id: "infrastructure", label: "Infrastructure", icon: Database, roles: ["admin"] },
  { id: "sessions", label: "Active Sessions", icon: Monitor, roles: ["admin"] },
  { id: "settings", label: "Settings", icon: Settings, roles: ["admin", "doctor", "nurse", "patient"] },
];

export const Sidebar = ({ role, currentPage, onNavigate, onLogout, userName }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const navItems = allNavItems.filter((item) => item.roles.includes(role));

  return (
    <aside className={cn(
      "h-screen flex flex-col vault-transition border-r border-sidebar-border",
      "bg-sidebar",
      collapsed ? "w-[68px]" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-sidebar-primary/20 shrink-0">
          <Shield className="h-4.5 w-4.5 text-sidebar-primary" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden flex-1">
            <h2 className="font-display font-bold text-sm text-sidebar-foreground tracking-tight">SecureMed</h2>
            <p className="text-xs text-sidebar-muted truncate">{userName || role}</p>
          </div>
        )}
        {!collapsed && <NotificationBell onClick={() => onNavigate("notifications")} />}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm vault-transition",
              currentPage === item.id
                ? "bg-sidebar-primary/15 text-sidebar-primary font-medium"
                : "text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
            )}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-sidebar-border space-y-0.5">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent/50 vault-transition"
        >
          {collapsed ? <ChevronRight className="h-[18px] w-[18px] shrink-0" /> : <ChevronLeft className="h-[18px] w-[18px] shrink-0" />}
          {!collapsed && <span>Collapse</span>}
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-destructive hover:bg-destructive/10 vault-transition"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};
