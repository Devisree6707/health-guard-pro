import { useState, useEffect } from "react";
import { Search, Plus, Edit2, Trash2, X, Save, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface Patient {
  id: string;
  patient_id: string;
  full_name: string;
  age: number;
  gender: string;
  condition: string | null;
  phone: string | null;
  email: string | null;
  risk_level: string;
  last_visit: string | null;
}

const emptyPatient = { patient_id: "", full_name: "", age: 0, gender: "Other", condition: "", phone: "", email: "", risk_level: "low" };

export const PatientsPage = () => {
  const { role } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyPatient);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    const { data, error } = await supabase.from("patients").select("*").order("created_at", { ascending: false });
    if (!error && data) setPatients(data);
    setLoading(false);
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleSave = async () => {
    if (!form.full_name || !form.patient_id) { toast.error("Name and Patient ID are required"); return; }

    if (editingId) {
      const { error } = await supabase.from("patients").update({
        full_name: form.full_name, age: form.age, gender: form.gender,
        condition: form.condition || null, phone: form.phone || null,
        email: form.email || null, risk_level: form.risk_level,
      }).eq("id", editingId);
      if (error) { toast.error(error.message); return; }
      toast.success("Patient updated");
    } else {
      const { error } = await supabase.from("patients").insert({
        patient_id: form.patient_id, full_name: form.full_name, age: form.age,
        gender: form.gender, condition: form.condition || null,
        phone: form.phone || null, email: form.email || null, risk_level: form.risk_level,
      });
      if (error) { toast.error(error.message); return; }
      toast.success("Patient added");
    }
    setShowForm(false);
    setEditingId(null);
    setForm(emptyPatient);
    fetchPatients();
  };

  const handleEdit = (p: Patient) => {
    setForm({ patient_id: p.patient_id, full_name: p.full_name, age: p.age, gender: p.gender, condition: p.condition || "", phone: p.phone || "", email: p.email || "", risk_level: p.risk_level });
    setEditingId(p.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this patient?")) return;
    const { error } = await supabase.from("patients").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Patient deleted");
    fetchPatients();
  };

  const filtered = patients.filter((p) =>
    p.full_name.toLowerCase().includes(search.toLowerCase()) || p.patient_id.toLowerCase().includes(search.toLowerCase())
  );

  const canEdit = role === "admin" || role === "doctor";
  const canDelete = role === "admin";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Patient Records</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage patient data with RBAC protection</p>
        </div>
        {(role === "admin" || role === "doctor" || role === "nurse") && (
          <Button onClick={() => { setForm(emptyPatient); setEditingId(null); setShowForm(true); }} className="hidden sm:flex">
            <Plus className="h-4 w-4 mr-2" />Add Patient
          </Button>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="glass-card-elevated space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold">{editingId ? "Edit Patient" : "New Patient"}</h3>
            <button onClick={() => setShowForm(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Patient ID</Label>
              <Input value={form.patient_id} onChange={(e) => setForm({ ...form, patient_id: e.target.value })} disabled={!!editingId} placeholder="P-001" className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="John Doe" className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Age</Label>
              <Input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: Number(e.target.value) })} className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Gender</Label>
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Condition</Label>
              <Input value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} placeholder="Hypertension" className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Risk Level</Label>
              <select value={form.risk_level} onChange={(e) => setForm({ ...form, risk_level: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm">
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="critical">Critical</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-background/50" />
            </div>
          </div>
          <Button onClick={handleSave}><Save className="h-4 w-4 mr-2" />{editingId ? "Update" : "Save"}</Button>
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by name or ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-background/50" />
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading patients...</div>
      ) : filtered.length === 0 ? (
        <div className="glass-card text-center py-12 text-muted-foreground">No patients found. Add your first patient above.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((patient) => (
            <div key={patient.id} className="glass-card group hover:shadow-elevated vault-transition">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-display font-semibold">{patient.full_name}</p>
                  <p className="text-xs text-muted-foreground">{patient.patient_id} • Age {patient.age} • {patient.gender}</p>
                </div>
                <div className="flex gap-1">
                  {canEdit && (
                    <button onClick={() => handleEdit(patient)} className="p-1.5 rounded-lg hover:bg-primary/10 vault-transition">
                      <Edit2 className="h-3.5 w-3.5 text-muted-foreground hover:text-primary" />
                    </button>
                  )}
                  {canDelete && (
                    <button onClick={() => handleDelete(patient.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 vault-transition">
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Condition</span>
                  <span className="font-medium">{patient.condition || "—"}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Visit</span>
                  <span>{patient.last_visit || "—"}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Risk Level</span>
                  <span className={`security-badge ${
                    patient.risk_level === "low" ? "security-badge-success" :
                    patient.risk_level === "medium" ? "security-badge-warning" :
                    "security-badge-danger"
                  }`}>{patient.risk_level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
