import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { LoginFlow } from "@/components/auth/LoginFlow";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { PatientsPage } from "@/components/dashboard/PatientsPage";
import { MedicalRecordsPage } from "@/components/dashboard/MedicalRecordsPage";
import { UserManagementPage } from "@/components/dashboard/UserManagementPage";
import { SecurityCenterPage } from "@/components/dashboard/SecurityCenterPage";
import { AuditLogsPage } from "@/components/dashboard/AuditLogsPage";
import { PenTestPage } from "@/components/dashboard/PenTestPage";
import { OWASPPage } from "@/components/dashboard/OWASPPage";
import { InfrastructurePage } from "@/components/dashboard/InfrastructurePage";
import { SessionsPage } from "@/components/dashboard/SessionsPage";
import { SettingsPage } from "@/components/dashboard/SettingsPage";
import { AppointmentsPage } from "@/components/dashboard/AppointmentsPage";
import { NotificationsPage } from "@/components/dashboard/NotificationsPage";

const Index = () => {
  const { user, role, profile, loading, signOut } = useAuth();
  const [currentPage, setCurrentPage] = useState("dashboard");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-mesh">
        <div className="w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <LoginFlow />;
  }

  const handleLogout = async () => {
    await signOut();
    setCurrentPage("dashboard");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <DashboardPage role={role} />;
      case "appointments": return <AppointmentsPage />;
      case "patients": return <PatientsPage />;
      case "records": return <MedicalRecordsPage role={role} />;
      case "notifications": return <NotificationsPage />;
      case "users": return <UserManagementPage />;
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
    <div className="flex h-screen bg-background gradient-mesh">
      <div className="hidden md:block">
        <Sidebar role={role} currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} userName={profile?.full_name} />
      </div>
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
      <MobileNav role={role} currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
};

export default Index;
