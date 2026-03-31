import { useState, useEffect } from "react";
import { CalendarDays, Plus, Edit2, Trash2, X, Save, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { format } from "date-fns";

interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_date: string;
  time_slot: string;
  status: string;
  reason: string | null;
  notes: string | null;
  patients?: { full_name: string; patient_id: string } | null;
}

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM",
];

const emptyForm = { patient_id: "", appointment_date: "", time_slot: "09:00 AM", reason: "", notes: "" };

export const AppointmentsPage = () => {
  const { user, role } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<{ id: string; full_name: string; patient_id: string; linked_user_id: string | null }[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "scheduled" | "completed" | "cancelled">("all");

  const fetchAppointments = async () => {
    const { data, error } = await supabase
      .from("appointments")
      .select("*, patients(full_name, patient_id)")
      .order("appointment_date", { ascending: true });
    if (!error && data) setAppointments(data as unknown as Appointment[]);
    setLoading(false);
  };

  const fetchPatients = async () => {
    const { data } = await supabase.from("patients").select("id, full_name, patient_id, linked_user_id");
    if (data) setPatients(data);
  };

  useEffect(() => { fetchAppointments(); fetchPatients(); }, []);

  const handleSave = async () => {
    if (!form.patient_id || !form.appointment_date || !form.time_slot) {
      toast.error("Patient, date, and time slot are required");
      return;
    }

    const payload = {
      patient_id: form.patient_id,
      doctor_id: user!.id,
      appointment_date: form.appointment_date,
      time_slot: form.time_slot,
      reason: form.reason || null,
      notes: form.notes || null,
    };

    if (editingId) {
      const { error } = await supabase.from("appointments").update(payload).eq("id", editingId);
      if (error) { toast.error(error.message); return; }
      toast.success("Appointment updated");
    } else {
      const { error } = await supabase.from("appointments").insert(payload);
      if (error) { toast.error(error.message); return; }
      toast.success("Appointment booked");

      // Send notification to patient
      const patient = patients.find(p => p.id === form.patient_id);
      if (patient?.linked_user_id) {
        await supabase.from("notifications").insert({
          user_id: patient.linked_user_id,
          title: "New Appointment Scheduled",
          message: `Your appointment has been scheduled for ${format(new Date(form.appointment_date), "MMM dd, yyyy")} at ${form.time_slot}.${form.reason ? ` Reason: ${form.reason}` : ""}`,
          type: "appointment",
        });
      }
    }
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    fetchAppointments();
  };

  const handleStatusChange = async (id: string, status: string, appointment: Appointment) => {
    const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success(`Appointment ${status}`);

    // Notify patient about status change
    const patient = patients.find(p => p.id === appointment.patient_id);
    if (patient?.linked_user_id) {
      await supabase.from("notifications").insert({
        user_id: patient.linked_user_id,
        title: `Appointment ${status.charAt(0).toUpperCase() + status.slice(1)}`,
        message: `Your appointment on ${format(new Date(appointment.appointment_date), "MMM dd, yyyy")} at ${appointment.time_slot} has been ${status}.`,
        type: status === "cancelled" ? "alert" : "appointment",
      });
    }
    fetchAppointments();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this appointment?")) return;
    const { error } = await supabase.from("appointments").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Appointment deleted");
    fetchAppointments();
  };

  const handleEdit = (a: Appointment) => {
    setForm({
      patient_id: a.patient_id,
      appointment_date: a.appointment_date,
      time_slot: a.time_slot,
      reason: a.reason || "",
      notes: a.notes || "",
    });
    setEditingId(a.id);
    setShowForm(true);
  };

  const filtered = appointments.filter(a => filter === "all" || a.status === filter);
  const isStaff = role === "admin" || role === "doctor" || role === "nurse";

  const statusIcon = (s: string) => {
    if (s === "completed") return <CheckCircle2 className="h-4 w-4 text-success" />;
    if (s === "cancelled") return <XCircle className="h-4 w-4 text-destructive" />;
    return <Clock className="h-4 w-4 text-warning" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Appointments</h1>
          <p className="text-sm text-muted-foreground mt-1">Schedule and manage patient appointments</p>
        </div>
        {isStaff && (
          <Button onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(true); }} className="hidden sm:flex">
            <Plus className="h-4 w-4 mr-2" />Book Appointment
          </Button>
        )}
      </div>

      {/* Booking Form */}
      {showForm && (
        <div className="glass-card-elevated space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold">{editingId ? "Edit Appointment" : "Book Appointment"}</h3>
            <button onClick={() => setShowForm(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Patient</Label>
              <select value={form.patient_id} onChange={(e) => setForm({ ...form, patient_id: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm">
                <option value="">Select patient...</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.full_name} ({p.patient_id})</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input type="date" value={form.appointment_date} onChange={(e) => setForm({ ...form, appointment_date: e.target.value })}
                min={format(new Date(), "yyyy-MM-dd")} className="bg-background/50" />
            </div>
            <div className="space-y-1.5">
              <Label>Time Slot</Label>
              <select value={form.time_slot} onChange={(e) => setForm({ ...form, time_slot: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm">
                {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Reason</Label>
              <Input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Check-up, follow-up..." className="bg-background/50" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Notes</Label>
              <Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Additional notes..." className="bg-background/50" />
            </div>
          </div>
          <Button onClick={handleSave}><Save className="h-4 w-4 mr-2" />{editingId ? "Update" : "Book"}</Button>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "scheduled", "completed", "cancelled"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm vault-transition ${filter === f ? "bg-primary/15 text-primary font-medium" : "bg-background/30 text-muted-foreground hover:bg-background/50"}`}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading appointments...</div>
      ) : filtered.length === 0 ? (
        <div className="glass-card text-center py-12 text-muted-foreground">No appointments found.</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((appt) => (
            <div key={appt.id} className="glass-card hover:shadow-elevated vault-transition">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-primary/10 mt-0.5">
                    <CalendarDays className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold">{appt.patients?.full_name || "Unknown"}</p>
                    <p className="text-xs text-muted-foreground">{appt.patients?.patient_id}</p>
                    <div className="flex items-center gap-3 mt-2 text-sm">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
                        {format(new Date(appt.appointment_date), "MMM dd, yyyy")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        {appt.time_slot}
                      </span>
                    </div>
                    {appt.reason && <p className="text-xs text-muted-foreground mt-1">Reason: {appt.reason}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`security-badge flex items-center gap-1 ${
                    appt.status === "completed" ? "security-badge-success" :
                    appt.status === "cancelled" ? "security-badge-danger" : "security-badge-warning"
                  }`}>
                    {statusIcon(appt.status)} {appt.status}
                  </span>
                  {isStaff && appt.status === "scheduled" && (
                    <div className="flex gap-1 ml-2">
                      <button onClick={() => handleStatusChange(appt.id, "completed", appt)} className="p-1.5 rounded-lg hover:bg-success/10" title="Complete">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      </button>
                      <button onClick={() => handleStatusChange(appt.id, "cancelled", appt)} className="p-1.5 rounded-lg hover:bg-destructive/10" title="Cancel">
                        <XCircle className="h-4 w-4 text-destructive" />
                      </button>
                      <button onClick={() => handleEdit(appt)} className="p-1.5 rounded-lg hover:bg-primary/10" title="Edit">
                        <Edit2 className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                  )}
                  {role === "admin" && (
                    <button onClick={() => handleDelete(appt.id)} className="p-1.5 rounded-lg hover:bg-destructive/10" title="Delete">
                      <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
