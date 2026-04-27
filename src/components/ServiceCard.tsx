import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className="group surface-card rounded-2xl p-6 hover:border-primary/60 transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_oklch(0.82_0.21_145/30%)]"
    >
      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:glow-sm transition-all">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
      <h3 className="font-display font-semibold text-lg mb-2">{service.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{service.short}</p>
    </Link>
  );
}
