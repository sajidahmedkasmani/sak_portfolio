import type { ReactNode } from "react";

export const inputCls =
  "w-full px-4 py-3 rounded-xl bg-white border-2 pf-line text-[15px] placeholder:text-[color:#9aa4b5] focus:outline-none focus:border-[color:var(--accent)] transition-colors";

type FieldProps = { label: string; name: string; defaultValue?: any; placeholder?: string; type?: string; hint?: string; required?: boolean; className?: string };

export function Field({ label, name, defaultValue, placeholder, type = "text", hint, required, className = "" }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-semibold mb-1.5">{label}</span>
      <input type={type} name={name} defaultValue={defaultValue ?? ""} placeholder={placeholder} required={required} className={inputCls} />
      {hint && <span className="block text-xs pf-muted mt-1.5">{hint}</span>}
    </label>
  );
}

export function Area({ label, name, defaultValue, placeholder, hint, required, rows = 3, className = "" }: Omit<FieldProps, "type"> & { rows?: number }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-semibold mb-1.5">{label}</span>
      <textarea name={name} defaultValue={defaultValue ?? ""} placeholder={placeholder} required={required} rows={rows} className={`${inputCls} resize-y`} />
      {hint && <span className="block text-xs pf-muted mt-1.5">{hint}</span>}
    </label>
  );
}

export function Save({ children }: { children: ReactNode }) {
  return (
    <button type="submit" className="pf-btn pf-accent-bg text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90">
      {children}
    </button>
  );
}

export function Card({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="pf-surface border pf-line rounded-2xl p-6 md:p-8">
      <h2 className="pf-display font-bold text-2xl">{title}</h2>
      {note && <p className="pf-muted mt-1.5 max-w-xl">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
