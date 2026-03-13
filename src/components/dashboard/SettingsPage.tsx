import { Shield, Lock, Bell, User, Globe, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SettingsPageProps {
  role: string;
}

export const SettingsPage = ({ role }: SettingsPageProps) => {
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
            <Label>Email</Label>
            <Input value={`${role}@securemed.com`} readOnly className="bg-muted/50" />
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <Input value={role.charAt(0).toUpperCase() + role.slice(1)} readOnly className="bg-muted/50" />
          </div>
        </div>
      </div>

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
            <Label>Current Password</Label>
            <Input type="password" placeholder="••••••••••••" />
          </div>
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input type="password" placeholder="Minimum 12 characters" />
          </div>
          <Button variant="secure" className="w-fit">Update Password</Button>
        </div>
      </div>
    </div>
  );
};
