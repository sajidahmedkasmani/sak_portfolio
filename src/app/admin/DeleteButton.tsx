"use client";

// Delete se pehle confirm poochta hai. `action` ek server action hai.
export default function DeleteButton({ action, label = "Delete", message = "Delete this? This cannot be undone." }: {
  action: (formData: FormData) => void | Promise<void>;
  label?: string;
  message?: string;
}) {
  return (
    <button
      type="submit"
      formAction={action}
      formNoValidate
      onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}
      className="px-4 py-3 rounded-xl text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors"
    >
      {label}
    </button>
  );
}
