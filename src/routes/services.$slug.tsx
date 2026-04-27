import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, TrendingUp } from "lucide-react";
import { services } from "@/data/services";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";
import { Reveal } from "@/components/Reveal";
import workflowImg from "@/assets/workflow-diagram.jpg";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    return {
      meta: [
        { title: `${s?.name ?? "Service"} — Waleed.AI` },
        { name: "description", content: s?.short ?? "" },
        { property: "og:title", content: `${s?.name ?? "Service"} — Waleed.AI` },
        { property: "og:description", content: s?.short ?? "" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display font-bold text-3xl">Service not found</h1>
      <Link to="/services" className="mt-6 inline-block text-primary">← All services</Link>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const Icon = service.icon;
  const idx = services.findIndex((s) => s.slug === service.slug);
  const next = services[(idx + 1) % services.length];

  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 pb-16">
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-10">
        <ArrowLeft className="w-4 h-4" /> All services
      </Link>

      <Reveal>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/40 flex items-center justify-center glow-sm">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          <span className="text-xs uppercase tracking-widest text-primary">Service</span>
        </div>
        <h1 className="font-display font-bold text-4xl md:text-6xl">{service.name}</h1>
        <p className="mt-4 text-xl md:text-2xl text-gradient font-display">{service.tagline}</p>
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-3xl">{service.description}</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-16">
        <h2 className="font-display font-bold text-2xl mb-6">Capabilities</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {service.features.map((f: string) => (
            <div key={f} className="surface-card rounded-xl p-5 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm">{f}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.15} className="mt-16">
        <h2 className="font-display font-bold text-2xl mb-6">Workflow</h2>
        <WorkflowDiagram steps={service.workflow} />
        <div className="mt-6 relative rounded-2xl overflow-hidden border border-border">
          <img src={workflowImg} alt="n8n workflow visualization" width={1280} height={768} loading="lazy" className="w-full opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
      </Reveal>

      <Reveal delay={0.18} className="mt-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="surface-card rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center glow-sm">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl">How it Works</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {service.name} runs as an end-to-end {service.stack[0]} workflow: it triggers on real-world events,
              routes data through a brand-tuned LLM layer, and executes actions on your tools — fully autonomously,
              with audit logs at every step.
            </p>
          </div>
          <div className="surface-card rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center glow-sm">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl">Business Benefits</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary">→</span> Reclaim 20–40 hours/week of manual ops</li>
              <li className="flex gap-2"><span className="text-primary">→</span> 24/7 execution with zero downtime</li>
              <li className="flex gap-2"><span className="text-primary">→</span> Measurable ROI within the first 30 days</li>
              <li className="flex gap-2"><span className="text-primary">→</span> Owned, exportable n8n workflows — no vendor lock-in</li>
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.22} className="mt-16">
        <h2 className="font-display font-bold text-2xl mb-6">Stack</h2>
        <div className="flex flex-wrap gap-3">
          {service.stack.map((t: string) => (
            <span key={t} className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-sm text-primary">{t}</span>
          ))}
        </div>
      </Reveal>

      <div className="mt-20 surface-card rounded-3xl p-10 text-center">
        <h3 className="font-display font-bold text-2xl md:text-3xl">Deploy {service.name} for your team.</h3>
        <p className="mt-3 text-muted-foreground">Live in days, not months.</p>
        <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold glow-primary hover:scale-105 transition-transform">
          Start a Project <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <Link to="/services/$slug" params={{ slug: next.slug }} className="mt-16 flex items-center justify-between surface-card rounded-2xl p-6 hover:border-primary/60 transition-all group">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Next service</div>
          <div className="font-display font-semibold text-lg mt-1">{next.name}</div>
        </div>
        <ArrowRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
