import { useState, useEffect } from "react";
import { AuthPage } from "@/components/auth/AuthPage";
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
import { AppointmentsPage } from "@/components/dashboard/AppointmentsPage";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

const Index = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState("patient");
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        if (session?.user) {
          // Fetch role from user_roles table
          const { data } = await supabase.rpc("get_user_role", {
            _user_id: session.user.id,
          });
          if (data) setRole(data);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        const { data } = await supabase.rpc("get_user_role", {
          _user_id: session.user.id,
        });
        if (data) setRole(data);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setCurrentPage("dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="h-8 w-8 border-2 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Initializing secure session...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <AuthPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <DashboardPage role={role} />;
      case "patients": return <PatientsPage />;
      case "records": return <MedicalRecordsPage role={role} />;
      case "appointments": return <AppointmentsPage role={role} />;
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
      <div className="hidden md:block">
        <Sidebar role={role} currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} />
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
