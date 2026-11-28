"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordField() {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        name="password"
        placeholder="Password"
        required
        autoFocus
        autoComplete="current-password"
        className="w-full px-4 py-4 pr-12 rounded-xl bg-white border-2 pf-line text-base focus:outline-none focus:border-[color:var(--accent)] transition-colors"
      />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 pf-muted hover:text-[color:var(--ink)]">
        {show ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );
}
