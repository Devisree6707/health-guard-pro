import { useState, useEffect } from "react";
import { UserCog, Shield, Trash2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface UserRow {
  user_id: string;
  role: string;
  profile?: { full_name: string; department: string | null } | null;
}

export const UserManagementPage = () => {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from("user_roles")
      .select("user_id, role, profile:profiles(full_name, department)")
      .order("role");
    if (!error && data) {
      setUsers(data.map((u: any) => ({
        user_id: u.user_id,
        role: u.role,
        profile: Array.isArray(u.profile) ? u.profile[0] : u.profile,
      })));
    }
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const changeRole = async (userId: string, newRole: string) => {
    const { error } = await supabase.from("user_roles").update({ role: newRole as any }).eq("user_id", userId);
    if (error) { toast.error(error.message); return; }
    toast.success("Role updated");
    fetchUsers();
  };

  const filtered = users.filter((u) =>
    (u.profile?.full_name || "").toLowerCase().includes(search.toLowerCase()) || u.role.includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">User Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage user roles and access permissions</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-background/50" />
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading users...</div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((user) => (
            <div key={user.user_id} className="glass-card flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                <UserCog className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold">{user.profile?.full_name || "Unknown User"}</p>
                <p className="text-xs text-muted-foreground">{user.profile?.department || "No department"}</p>
              </div>
              <select
                value={user.role}
                onChange={(e) => changeRole(user.user_id, e.target.value)}
                className="rounded-lg border border-input bg-background/50 px-3 py-2 text-sm"
              >
                <option value="admin">Admin</option>
                <option value="doctor">Doctor</option>
                <option value="nurse">Nurse</option>
                <option value="patient">Patient</option>
              </select>
              <span className={`security-badge ${
                user.role === "admin" ? "security-badge-danger" :
                user.role === "doctor" ? "security-badge-info" :
                user.role === "nurse" ? "security-badge-warning" :
                "security-badge-success"
              }`}>{user.role}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
