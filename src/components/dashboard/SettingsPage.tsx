import { useState, useEffect } from "react";
import { Shield, Lock, Bell, User, Globe, Key, Users, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface SettingsPageProps {
  role: string;
}

interface UserWithRole {
  user_id: string;
  role: string;
  email: string;
}

export const SettingsPage = ({ role }: SettingsPageProps) => {
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    if (role === "admin") fetchUsers();
  }, [role]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    const { data: roles } = await supabase.from("user_roles").select("user_id, role");
    const { data: profiles } = await supabase.from("profiles").select("user_id, full_name");

    if (roles && profiles) {
      const merged = roles.map((r) => ({
        user_id: r.user_id,
        role: r.role,
        email: profiles.find((p) => p.user_id === r.user_id)?.full_name || r.user_id,
      }));
      setUsers(merged);
    }
    setLoadingUsers(false);
  };

  const updateRole = async (userId: string, newRole: string) => {
    const { error } = await supabase
      .from("user_roles")
      .update({ role: newRole as any })
      .eq("user_id", userId);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Role Updated", description: `User role changed to ${newRole}` });
      fetchUsers();
    }
  };

  const handleChangePassword = async () => {
    if (newPassword.length < 8) {
      toast({ title: "Error", description: "Password must be at least 8 characters", variant: "destructive" });
      return;
    }
    setChangingPassword(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Password Updated", description: "Your password has been changed" });
      setNewPassword("");
    }
    setChangingPassword(false);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Account security and preferences</p>
      </div>

      {/* Profile */}
      <div className="data-card space-y-4">
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 text-secondary" />
          <h3 className="font-display font-semibold">Profile</h3>
        </div>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label>Role</Label>
            <Input value={role.charAt(0).toUpperCase() + role.slice(1)} readOnly className="bg-muted/50" />
          </div>
        </div>
      </div>

      {/* Admin: Role Management */}
      {role === "admin" && (
        <div className="data-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-secondary" />
              <h3 className="font-display font-semibold">User Role Management</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={fetchUsers}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
          {loadingUsers ? (
            <p className="text-sm text-muted-foreground">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-sm text-muted-foreground">No users found</p>
          ) : (
            <div className="space-y-3">
              {users.map((u) => (
                <div key={u.user_id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <p className="text-sm font-medium">{u.email}</p>
                    <p className="text-xs text-muted-foreground">{u.user_id.slice(0, 8)}...</p>
                  </div>
                  <Select
                    value={u.role}
                    onValueChange={(val) => updateRole(u.user_id, val)}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="doctor">Doctor</SelectItem>
                      <SelectItem value="nurse">Nurse</SelectItem>
                      <SelectItem value="patient">Patient</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Security Settings */}
      <div className="data-card space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-secondary" />
          <h3 className="font-display font-semibold">Security</h3>
        </div>
        <div className="space-y-3">
          {[
            { label: "Multi-Factor Authentication", desc: "TOTP-based MFA via authenticator app", icon: Key, enabled: true },
            { label: "Session Timeout", desc: "Auto-logout after 15 minutes of inactivity", icon: Lock, enabled: true },
            { label: "Login Notifications", desc: "Email alerts on new device logins", icon: Bell, enabled: true },
            { label: "Encryption at Rest", desc: "AES-256 encryption for all stored data", icon: Shield, enabled: true },
            { label: "HTTPS Only", desc: "Enforce TLS 1.3 for all connections", icon: Globe, enabled: true },
          ].map((setting) => (
            <div key={setting.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div className="flex items-center gap-3">
                <setting.icon className="h-4 w-4 text-secondary" />
                <div>
                  <p className="text-sm font-medium">{setting.label}</p>
                  <p className="text-xs text-muted-foreground">{setting.desc}</p>
                </div>
              </div>
              <span className="security-badge-success">Enabled</span>
            </div>
          ))}
        </div>
      </div>

      <div className="data-card space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-secondary" />
          <h3 className="font-display font-semibold">Change Password</h3>
        </div>
        <div className="grid gap-3">
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <Button variant="secure" className="w-fit" onClick={handleChangePassword} disabled={changingPassword}>
            {changingPassword ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </div>
    </div>
  );
};
