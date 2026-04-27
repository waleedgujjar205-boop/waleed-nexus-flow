import type { Service } from "@/data/services";

// Brand-flavored neon icon badges — color-tinted by service category
const TINTS: Record<string, string> = {
  "seo-posting-agent": "from-blue-500/30 to-primary/30",
  "social-engagement": "from-sky-500/30 to-primary/30",
  "calling-agent": "from-emerald-500/30 to-primary/30",
  "content-auto-pilot": "from-pink-500/30 to-primary/30",
  "meta-growth": "from-fuchsia-500/30 to-primary/30",
  "enterprise-email-ai": "from-cyan-500/30 to-primary/30",
  "cris": "from-violet-500/30 to-primary/30",
  "lead-gen": "from-amber-500/30 to-primary/30",
};

export function BrandIcon({ service, size = 12 }: { service: Service; size?: number }) {
  const Icon = service.icon;
  const tint = TINTS[service.slug] ?? "from-primary/30 to-primary/10";
  return (
    <div
      className={`relative w-${size} h-${size} rounded-xl border border-primary/40 bg-gradient-to-br ${tint} flex items-center justify-center shadow-[0_0_24px_-4px_oklch(0.82_0.21_145/50%)]`}
    >
      <Icon className="w-6 h-6 text-primary drop-shadow-[0_0_8px_oklch(0.82_0.21_145/80%)]" />
      <div className="absolute inset-0 rounded-xl bg-primary/0 group-hover:bg-primary/5 transition-colors" />
    </div>
  );
}
