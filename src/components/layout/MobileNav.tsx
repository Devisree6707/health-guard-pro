import { LayoutDashboard, Users, FileText, Shield, Settings, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  role: string;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const mobileItems = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "patients", label: "Patients", icon: Users, roles: ["admin", "doctor", "nurse"] },
  { id: "records", label: "Records", icon: FileText, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "appointments", label: "Appts", icon: CalendarDays, roles: ["admin", "doctor", "nurse", "patient"] },
  { id: "security", label: "Security", icon: Shield, roles: ["admin"] },
  { id: "settings", label: "Settings", icon: Settings, roles: ["admin", "doctor", "nurse", "patient"] },
];

export const MobileNav = ({ role, currentPage, onNavigate }: MobileNavProps) => {
  const items = mobileItems.filter((item) => item.roles.includes(role));

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t z-50 md:hidden">
      <div className="flex items-center justify-around py-2 px-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg vault-transition min-w-0",
              currentPage === item.id ? "text-secondary" : "text-muted-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[10px] font-medium truncate">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
