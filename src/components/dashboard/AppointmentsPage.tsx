import { useState, useEffect } from "react";
import { Calendar, Clock, Plus, User, AlertTriangle, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface AppointmentsPageProps {
  role: string;
}

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM",
];

interface Appointment {
  id: string;
  appointment_date: string;
  time_slot: string;
  status: string;
  reason: string | null;
  notes: string | null;
  patient_id: string;
  doctor_id: string;
}

export const AppointmentsPage = ({ role }: AppointmentsPageProps) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .order("appointment_date", { ascending: true });

    if (!error && data) {
      setAppointments(data);
    }
    setLoading(false);
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast({ title: "Error", description: "You must be logged in", variant: "destructive" });
      setSubmitting(false);
      return;
    }

    const { error } = await supabase.from("appointments").insert({
      appointment_date: date,
      time_slot: timeSlot,
      reason,
      patient_id: user.id,
      doctor_id: user.id, // Will be assigned by staff in real use
      status: "scheduled",
    });

    if (error) {
      toast({ title: "Booking Failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Appointment Booked", description: `Scheduled for ${date} at ${timeSlot}` });
      setShowForm(false);
      setDate("");
      setTimeSlot("");
      setReason("");
      fetchAppointments();
    }
    setSubmitting(false);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", id);

    if (!error) {
      toast({ title: "Updated", description: `Appointment ${status}` });
      fetchAppointments();
    }
  };

  const isUpcoming = (dateStr: string) => {
    const apptDate = new Date(dateStr);
    const today = new Date();
    const diff = (apptDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "security-badge-warning";
      case "completed": return "security-badge-success";
      case "cancelled": return "security-badge-danger";
      default: return "security-badge-warning";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">
            {role === "patient" ? "My Appointments" : "Appointment Management"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {role === "patient" ? "View and book your appointments" : "Manage and schedule patient appointments"}
          </p>
        </div>
        <Button variant="secure" onClick={() => setShowForm(!showForm)}>
          {showForm ? <X className="h-4 w-4 mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
          {showForm ? "Cancel" : "Book Appointment"}
        </Button>
      </div>

      {/* Booking Form */}
      {showForm && (
        <div className="data-card-elevated">
          <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-secondary" />
            New Appointment
          </h3>
          <form onSubmit={handleBook} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Time Slot</Label>
              <Select value={timeSlot} onValueChange={setTimeSlot} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS.map((slot) => (
                    <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2 space-y-2">
              <Label>Reason for Visit</Label>
              <Input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Brief description of your visit reason"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="secure" disabled={submitting || !timeSlot}>
                {submitting ? "Booking..." : "Confirm Booking"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Upcoming Notification Banner */}
      {appointments.some((a) => isUpcoming(a.appointment_date) && a.status === "scheduled") && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-warning/10 border border-warning/20">
          <AlertTriangle className="h-5 w-5 text-warning shrink-0" />
          <div>
            <p className="text-sm font-semibold text-warning">Upcoming Appointments</p>
            <p className="text-xs text-muted-foreground">
              You have appointments approaching within the next 3 days
            </p>
          </div>
        </div>
      )}

      {/* Appointments List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading appointments...</div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No appointments found</p>
          <p className="text-xs mt-1">Click "Book Appointment" to schedule one</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((appt) => (
            <div
              key={appt.id}
              className={`data-card flex items-center gap-4 ${
                isUpcoming(appt.appointment_date) && appt.status === "scheduled" ? "ring-1 ring-warning/30" : ""
              }`}
            >
              <div className="p-3 rounded-xl bg-secondary/10 shrink-0">
                <Calendar className="h-5 w-5 text-secondary" />
              </div>
              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-4 gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="text-sm font-semibold">{appt.appointment_date}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Time</p>
                  <p className="text-sm flex items-center gap-1">
                    <Clock className="h-3 w-3" />{appt.time_slot}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Reason</p>
                  <p className="text-sm truncate">{appt.reason || "General checkup"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`security-badge ${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </span>
                  {isUpcoming(appt.appointment_date) && appt.status === "scheduled" && (
                    <span className="text-xs text-warning font-medium">Soon!</span>
                  )}
                </div>
              </div>
              {/* Staff actions */}
              {(role === "admin" || role === "doctor") && appt.status === "scheduled" && (
                <div className="flex gap-1 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(appt.id, "completed")}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => updateStatus(appt.id, "cancelled")}
                    className="text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
