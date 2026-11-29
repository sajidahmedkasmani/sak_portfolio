import type { ReactNode } from "react";

export const inputCls =
  "w-full px-4 py-3 rounded-xl bg-white border-2 pf-line text-[15px] placeholder:text-[color:#9aa4b5] focus:outline-none focus:border-[color:var(--accent)] transition-colors";

export type F = {
  name: string; label: string;
  kind?: "text" | "number" | "area" | "select" | "check";
  options?: [string, string][]; placeholder?: string; hint?: string; wide?: boolean; required?: boolean;
};

export function FieldBy({ f, value }: { f: F; value?: any }) {
  const wrap = f.wide ? "sm:col-span-2" : "";
  if (f.kind === "check") {
    return (
      <label className={`flex items-center gap-3 pt-7 font-medium ${wrap}`}>
        <input type="checkbox" name={f.name} defaultChecked={!!value} className="w-5 h-5 accent-[color:var(--accent)]" /> {f.label}
      </label>
    );
  }
  return (
    <label className={`block ${wrap}`}>
      <span className="block text-sm font-semibold mb-1.5">{f.label}</span>
      {f.kind === "area" ? (
        <textarea name={f.name} defaultValue={value ?? ""} placeholder={f.placeholder} required={f.required} rows={3} className={`${inputCls} resize-y`} />
      ) : f.kind === "select" ? (
        <select name={f.name} defaultValue={value ?? f.options?.[0]?.[0]} className={inputCls}>
          {f.options?.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ) : (
        <input type={f.kind === "number" ? "number" : "text"} name={f.name} defaultValue={value ?? (f.kind === "number" ? 0 : "")} placeholder={f.placeholder} required={f.required} className={inputCls} />
      )}
      {f.hint && <span className="block text-xs pf-muted mt-1.5">{f.hint}</span>}
    </label>
  );
}

export const Field = ({ label, name, defaultValue, ...r }: { label: string; name: string; defaultValue?: any; placeholder?: string; hint?: string; wide?: boolean; required?: boolean; kind?: F["kind"] }) =>
  <FieldBy f={{ name, label, ...r }} value={defaultValue} />;

export function Save({ children }: { children: ReactNode }) {
  return <button type="submit" className="pf-btn pf-accent-bg text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90">{children}</button>;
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
