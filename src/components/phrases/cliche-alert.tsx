import { AlertTriangle } from "lucide-react";

export function ClicheAlert() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-gold/50 bg-gold-light p-4">
      <AlertTriangle className="h-4 w-4 text-gold-dark shrink-0" />
      <p className="text-sm">
        For Band 7-8, avoid phrases marked as &ldquo;cliche&rdquo; — examiners
        expect original language, not memorized templates.
      </p>
    </div>
  );
}
