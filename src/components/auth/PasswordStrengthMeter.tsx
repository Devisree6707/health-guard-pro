import { useMemo } from "react";
import { Check, X } from "lucide-react";

interface PasswordStrengthMeterProps {
  password: string;
}

const requirements = [
  { label: "At least 12 characters", test: (p: string) => p.length >= 12 },
  { label: "Uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { label: "Number", test: (p: string) => /[0-9]/.test(p) },
  { label: "Special character", test: (p: string) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
];

export const PasswordStrengthMeter = ({ password }: PasswordStrengthMeterProps) => {
  const results = useMemo(() => requirements.map((r) => ({ ...r, passed: r.test(password) })), [password]);
  const strength = results.filter((r) => r.passed).length;
  const percent = (strength / requirements.length) * 100;

  const barColor =
    strength <= 1 ? "bg-destructive" : strength <= 3 ? "bg-warning" : "bg-success";

  if (!password) return null;

  return (
    <div className="space-y-3">
      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <div className={`h-full rounded-full vault-transition ${barColor}`} style={{ width: `${percent}%` }} />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {results.map((r) => (
          <div key={r.label} className="flex items-center gap-1.5 text-xs">
            {r.passed ? (
              <Check className="h-3 w-3 text-success shrink-0" />
            ) : (
              <X className="h-3 w-3 text-muted-foreground shrink-0" />
            )}
            <span className={r.passed ? "text-success" : "text-muted-foreground"}>{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
