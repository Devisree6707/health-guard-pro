import { useState } from "react";
import { LoginFlow } from "@/components/auth/LoginFlow";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { PatientsPage } from "@/components/dashboard/PatientsPage";
import { MedicalRecordsPage } from "@/components/dashboard/MedicalRecordsPage";
import { SecurityCenterPage } from "@/components/dashboard/SecurityCenterPage";
import { AuditLogsPage } from "@/components/dashboard/AuditLogsPage";
import { PenTestPage } from "@/components/dashboard/PenTestPage";
import { OWASPPage } from "@/components/dashboard/OWASPPage";
import { InfrastructurePage } from "@/components/dashboard/InfrastructurePage";
import { SessionsPage } from "@/components/dashboard/SessionsPage";
import { SettingsPage } from "@/components/dashboard/SettingsPage";

const Index = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [role, setRole] = useState("admin");
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleLogin = (userRole: string) => {
    setRole(userRole);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setCurrentPage("dashboard");
  };

  if (!authenticated) {
    return <LoginFlow onComplete={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <DashboardPage role={role} />;
      case "patients": return <PatientsPage />;
      case "records": return <MedicalRecordsPage role={role} />;
      case "security": return <SecurityCenterPage />;
      case "audit": return <AuditLogsPage />;
      case "pentest": return <PenTestPage />;
      case "owasp": return <OWASPPage />;
      case "infrastructure": return <InfrastructurePage />;
      case "sessions": return <SessionsPage />;
      case "settings": return <SettingsPage role={role} />;
      default: return <DashboardPage role={role} />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar role={role} currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>

      {/* Mobile Nav */}
      <MobileNav role={role} currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
};

export default Index;
