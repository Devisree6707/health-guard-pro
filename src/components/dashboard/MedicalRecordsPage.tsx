import { useState, useEffect } from "react";
import { FileText, Lock, Clock, Shield, Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface MedicalRecord {
  id: string;
  record_id: string;
  patient_id: string;
  record_type: string;
  title: string;
  description: string | null;
  doctor_name: string | null;
  date: string;
  encrypted: boolean;
  patients?: { full_name: string; patient_id: string } | null;
}

const emptyForm = { record_id: "", patient_id: "", record_type: "Lab Results", title: "", description: "", doctor_name: "" };

interface MedicalRecordsPageProps {
  role: string;
}

export const MedicalRecordsPage = ({ role }: MedicalRecordsPageProps) => {
  const { user } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState<{ id: string; full_name: string }[]>([]);

  const fetchRecords = async () => {
    const { data, error } = await supabase
      .from("medical_records")
      .select("*, patients(full_name, patient_id)")
      .order("date", { ascending: false });
    if (!error && data) setRecords(data);
    setLoading(false);
  };

  const fetchPatients = async () => {
    const { data } = await supabase.from("patients").select("id, full_name");
    if (data) setPatients(data);
  };

  useEffect(() => { fetchRecords(); fetchPatients(); }, []);

  const handleSave = async () => {
    if (!form.title || !form.record_id || !form.patient_id) {
      toast.error("Title, Record ID, and Patient are required");
      return;
    }
    const payload = {
      record_type: form.record_type,
      title: form.title,
      description: form.description || null,
      doctor_name: form.doctor_name || null,
      doctor_id: user?.id,
    };

    if (editingId) {
      const { error } = await supabase.from("medical_records").update(payload).eq("id", editingId);
      if (error) { toast.error(error.message); return; }
      toast.success("Record updated");
    } else {
      const { error } = await supabase.from("medical_records").insert({
        ...payload,
        record_id: form.record_id,
        patient_id: form.patient_id,
      });
      if (error) { toast.error(error.message); return; }
      toast.success("Record created");
    }
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchRecords();
  };

  const handleEdit = (r: MedicalRecord) => {
    setForm({
      record_id: r.record_id, patient_id: r.patient_id, record_type: r.record_type,
      title: r.title, description: r.description || "", doctor_name: r.doctor_name || "",
    });
    setEditingId(r.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this record?")) return;
    const { error } = await supabase.from("medical_records").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Record deleted");
    fetchRecords();
  };

  const canEdit = role === "admin" || role === "doctor";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">
            {role === "patient" ? "My Medical Records" : "Medical Records"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">AES-256 encrypted records with access control</p>
        </div>
        {canEdit && (
          <Button onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(true); }}>
            <Plus className="h-4 w-4 mr-2" />New Record
          </Button>
        )}
      </div>

      {showForm && (
        <div className="glass-card-elevated space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold">{editingId ? "Edit Record" : "New Record"}</h3>
            <button onClick={() => setShowForm(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Record ID</Label>
              <Input value={form.record_id} onChange={(e) => setForm({ ...form, record_id: e.target.value })} disabled={!!editingId} placeholder="MR-2026-001" className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Patient</Label>
              <select value={form.patient_id} onChange={(e) => setForm({ ...form, patient_id: e.target.value })} disabled={!!editingId} className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm">
                <option value="">Select patient...</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.full_name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <select value={form.record_type} onChange={(e) => setForm({ ...form, record_type: e.target.value })} className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm">
                {["Lab Results", "Prescription", "ECG Report", "Imaging", "Consultation Notes", "Surgery Report", "Discharge Summary"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Blood Panel Results" className="bg-background/50" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Description</Label>
              <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional details..." className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Doctor Name</Label>
              <Input value={form.doctor_name} onChange={(e) => setForm({ ...form, doctor_name: e.target.value })} placeholder="Dr. Smith" className="bg-background/50" />
            </div>
          </div>
          <Button onClick={handleSave}><Save className="h-4 w-4 mr-2" />{editingId ? "Update" : "Save"}</Button>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading records...</div>
      ) : records.length === 0 ? (
        <div className="glass-card text-center py-12 text-muted-foreground">No records found.</div>
      ) : (
        <div className="grid gap-4">
          {records.map((record) => (
            <div key={record.id} className="glass-card flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-4 gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">Patient</p>
                  <p className="text-sm font-semibold truncate">{record.patients?.full_name || "Unknown"}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Type</p>
                  <p className="text-sm">{record.record_type}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Title</p>
                  <p className="text-sm">{record.title}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="text-sm flex items-center gap-1"><Clock className="h-3 w-3" />{record.date}</p>
                  </div>
                  {record.encrypted && (
                    <div className="flex items-center gap-1 text-success ml-auto">
                      <Lock className="h-3 w-3" /><Shield className="h-3 w-3" />
                    </div>
                  )}
                </div>
              </div>
              {canEdit && (
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => handleEdit(record)} className="p-2 rounded-lg hover:bg-primary/10"><Edit2 className="h-4 w-4 text-muted-foreground" /></button>
                  {role === "admin" && (
                    <button onClick={() => handleDelete(record.id)} className="p-2 rounded-lg hover:bg-destructive/10"><Trash2 className="h-4 w-4 text-muted-foreground" /></button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
