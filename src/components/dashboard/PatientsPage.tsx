import { useState } from "react";
import { Search, Plus, FileText, Shield, MoreVertical, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const patients = [
  { id: "P-001", name: "James Mitchell", age: 45, condition: "Hypertension", lastVisit: "2026-03-10", risk: "low" },
  { id: "P-002", name: "Sarah Williams", age: 32, condition: "Type 2 Diabetes", lastVisit: "2026-03-12", risk: "medium" },
  { id: "P-003", name: "Robert Chen", age: 67, condition: "Cardiac Arrhythmia", lastVisit: "2026-03-08", risk: "high" },
  { id: "P-004", name: "Emily Davis", age: 28, condition: "Asthma", lastVisit: "2026-03-11", risk: "low" },
  { id: "P-005", name: "Michael Johnson", age: 54, condition: "COPD", lastVisit: "2026-03-09", risk: "high" },
  { id: "P-006", name: "Lisa Anderson", age: 41, condition: "Migraine", lastVisit: "2026-03-13", risk: "low" },
  { id: "P-007", name: "David Brown", age: 72, condition: "Heart Failure", lastVisit: "2026-03-07", risk: "high" },
  { id: "P-008", name: "Anna Martinez", age: 38, condition: "Gestational Diabetes", lastVisit: "2026-03-11", risk: "medium" },
];

const riskOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

export const PatientsPage = () => {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("all");

  const filtered = patients
    .filter((p) =>
      (p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase())) &&
      (riskFilter === "all" || p.risk === riskFilter)
    )
    .sort((a, b) => riskOrder[a.risk] - riskOrder[b.risk]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Patient Records</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage patient data with RBAC protection</p>
        </div>
        <Button variant="secure" className="hidden sm:flex">
          <Plus className="h-4 w-4 mr-2" />Add Patient
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {["all", "high", "medium", "low"].map((level) => (
            <Button
              key={level}
              size="sm"
              variant={riskFilter === level ? "default" : "outline"}
              onClick={() => setRiskFilter(level)}
              className={riskFilter === level && level === "high" ? "bg-destructive hover:bg-destructive/90" : riskFilter === level && level === "medium" ? "bg-warning hover:bg-warning/90 text-warning-foreground" : ""}
            >
              {level === "all" ? "All" : level.charAt(0).toUpperCase() + level.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((patient) => (
          <div key={patient.id} className="data-card-elevated group hover:shadow-elevated vault-transition">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-display font-semibold">{patient.name}</p>
                <p className="text-xs text-muted-foreground">{patient.id} • Age {patient.age}</p>
              </div>
              <button className="p-1 rounded hover:bg-muted vault-transition">
                <MoreVertical className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Condition</span>
                <span className="font-medium">{patient.condition}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last Visit</span>
                <span>{patient.lastVisit}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Risk Level</span>
                <span className={`security-badge ${
                  patient.risk === "low" ? "security-badge-success" : patient.risk === "medium" ? "security-badge-warning" : "security-badge-danger"
                }`}>{patient.risk}</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4 pt-3 border-t">
              <Button variant="outline" size="sm" className="flex-1">
                <FileText className="h-3 w-3 mr-1" />Records
              </Button>
              <Button variant="ghost" size="sm">
                <Shield className="h-3 w-3 mr-1" />Access Log
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
