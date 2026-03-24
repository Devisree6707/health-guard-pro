import { FileText, Lock, Clock, Shield } from "lucide-react";

interface MedicalRecordsPageProps {
  role: string;
}

const records = [
  { id: "MR-2026-001", patient: "James Mitchell", type: "Lab Results", date: "2026-03-10", doctor: "Dr. Chen", encrypted: true },
  { id: "MR-2026-002", patient: "Sarah Williams", type: "Prescription", date: "2026-03-12", doctor: "Dr. Patel", encrypted: true },
  { id: "MR-2026-003", patient: "Robert Chen", type: "ECG Report", date: "2026-03-08", doctor: "Dr. Chen", encrypted: true },
  { id: "MR-2026-004", patient: "Emily Davis", type: "Imaging (X-Ray)", date: "2026-03-11", doctor: "Dr. Kim", encrypted: true },
  { id: "MR-2026-005", patient: "Michael Johnson", type: "Pulmonary Function", date: "2026-03-09", doctor: "Dr. Patel", encrypted: true },
  { id: "MR-2026-006", patient: "Lisa Anderson", type: "Consultation Notes", date: "2026-03-13", doctor: "Dr. Kim", encrypted: true },
];

// Patient sees only their own records
const patientRecords = [
  { id: "MR-2026-007", patient: "You", type: "Lab Results - Blood Panel", date: "2026-03-10", doctor: "Dr. Chen", encrypted: true },
  { id: "MR-2026-008", patient: "You", type: "Prescription - Metformin", date: "2026-03-08", doctor: "Dr. Patel", encrypted: true },
  { id: "MR-2026-009", patient: "You", type: "Annual Physical Report", date: "2026-02-15", doctor: "Dr. Chen", encrypted: true },
];

export const MedicalRecordsPage = ({ role }: MedicalRecordsPageProps) => {
  const displayRecords = role === "patient" ? patientRecords : records;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">
          {role === "patient" ? "My Medical Records" : "Medical Records"}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {role === "patient"
            ? "Your personal health records — AES-256 encrypted"
            : "AES-256 encrypted records with access-controlled viewing"}
        </p>
      </div>

      <div className="grid gap-4">
        {displayRecords.map((record) => (
          <div key={record.id} className="data-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-secondary/10 shrink-0">
              <FileText className="h-5 w-5 text-secondary" />
            </div>
            <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-4 gap-2">
              <div>
                <p className="text-xs text-muted-foreground">{role === "patient" ? "Record ID" : "Patient"}</p>
                <p className="text-sm font-semibold truncate">{role === "patient" ? record.id : record.patient}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Type</p>
                <p className="text-sm">{record.type}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Doctor</p>
                <p className="text-sm">{record.doctor}</p>
              </div>
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="text-sm flex items-center gap-1"><Clock className="h-3 w-3" />{record.date}</p>
                </div>
                {record.encrypted && (
                  <div className="flex items-center gap-1 text-success ml-auto">
                    <Lock className="h-3 w-3" />
                    <Shield className="h-3 w-3" />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
