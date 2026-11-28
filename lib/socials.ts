// Ek jagah se saare social links. Naya platform add karna ho to bas yahan ek line add karein.
// `key` = Profile table ka column name.
const ALL = [
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "github", label: "GitHub" },
  { key: "facebook", label: "Facebook" },
  { key: "threads", label: "Threads" },
  { key: "snapchat", label: "Snapchat" },
  { key: "saylani", label: "Saylani IT Alumni" },
];

export type Social = { key: string; label: string; href: string };

export function getSocials(profile: any, only?: string[]): Social[] {
  return ALL.filter((s) => profile?.[s.key] && (!only || only.includes(s.key)))
    .map((s) => ({ ...s, href: profile[s.key] as string }));
}
