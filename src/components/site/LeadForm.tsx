import { useState, useId } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LEADS_FORM_KEY } from "@/lib/site";

export type FormType = "health" | "life" | "car-home" | "business-travel" | "pension" | "general";

const FORM_TYPE_LABELS: Record<FormType, string> = {
  health: "ביטוח בריאות",
  life: "ביטוח חיים",
  "car-home": "ביטוח רכב ודירה",
  "business-travel": "ביטוח עסקים ונסיעות",
  pension: "פנסיה וחיסכון",
  general: "פנייה כללית",
};

export type Field =
  | { name: string; label: string; type: "text" | "tel" | "email"; required?: boolean }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean }
  | { name: string; label: string; type: "textarea" };

const inputCls =
  "w-full rounded-md border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30";

export function LeadForm({
  formType,
  fields,
  submitLabel = "שליחה",
  compact,
}: {
  formType: FormType;
  fields: Field[];
  submitLabel?: string;
  compact?: boolean;
}) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const details: Record<string, string> = {};
    for (const f of fields) {
      if (["name", "phone", "email"].includes(f.name)) continue;
      const v = String(fd.get(f.name) ?? "").trim();
      if (v) details[f.label] = v;
    }
    // Honeypot: bots fill hidden fields, people don't.
    if (String(fd.get("botcheck") ?? "")) {
      setStatus("done");
      return;
    }
    const name = String(fd.get("name") ?? "").trim().slice(0, 100);
    const phone = String(fd.get("phone") ?? "").trim().slice(0, 30);
    const email = String(fd.get("email") ?? "").trim();
    const payload: Record<string, string> = {
      access_key: LEADS_FORM_KEY,
      subject: `ליד חדש מהאתר – ${FORM_TYPE_LABELS[formType]} – ${name}`,
      from_name: "אתר ג'ינג'י סוכנות לביטוח בע\"מ",
      "סוג פנייה": FORM_TYPE_LABELS[formType],
      "שם מלא": name,
      "טלפון": phone,
      ...(email ? { "אימייל": email, replyto: email } : {}),
      ...details,
      "אישור דיוור": fd.get("consent") === "on" ? "כן" : "לא",
      "עמוד": typeof window !== "undefined" ? window.location.pathname : "",
    };
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      setStatus(res.ok && json.success ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-xl border border-primary/30 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">תודה! הפרטים התקבלו</h3>
        <p className="mt-2 text-muted-foreground">נחזור אליכם בהקדם.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`} noValidate={false}>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const full = f.type === "textarea" || compact;
        const required = "required" in f && f.required;
        return (
          <div key={f.name} className={full ? "sm:col-span-2" : ""}>
            <label htmlFor={fid} className="mb-1.5 block text-sm font-medium">
              {f.label} {required && <span className="text-primary" aria-hidden>*</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={fid} name={f.name} rows={3} maxLength={1000} className={`${inputCls} resize-none`} />
            ) : f.type === "select" ? (
              <select id={fid} name={f.name} required={required} defaultValue="" className={inputCls}>
                <option value="" disabled>בחרו...</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input
                id={fid}
                name={f.name}
                type={f.type}
                required={required}
                maxLength={f.type === "tel" ? 20 : 100}
                pattern={f.type === "tel" ? "[0-9+\\-\\s]{9,20}" : undefined}
                autoComplete={f.name === "name" ? "name" : f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                dir={f.type === "tel" || f.type === "email" ? "ltr" : undefined}
                className={`${inputCls} ${f.type === "tel" || f.type === "email" ? "text-right" : ""}`}
              />
            )}
          </div>
        );
      })}
      <p className="sm:col-span-2 text-sm text-muted-foreground">אין צורך לכתוב בטופס מידע רפואי או מספרי פוליסות — את הפרטים נעבור יחד בשיחה.</p>
      <div className="sm:col-span-2 flex items-start gap-3">
        <input id={`${id}-consent`} name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-primary" />
        <label htmlFor={`${id}-consent`} className="text-sm text-muted-foreground">
          אני מאשר/ת קבלת עדכונים ודיוור. קראתי את{" "}
          <Link to="/privacy" className="font-medium text-primary-deep underline">מדיניות הפרטיות</Link>.
        </label>
      </div>
      {status === "error" && (
        <p role="alert" className="sm:col-span-2 text-sm text-destructive">אירעה שגיאה בשליחה. נסו שוב.</p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto px-10">
          {status === "sending" ? "שולח..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}

export const BASIC_FIELDS: Field[] = [
  { name: "name", label: "שם מלא", type: "text", required: true },
  { name: "phone", label: "טלפון", type: "tel", required: true },
];
