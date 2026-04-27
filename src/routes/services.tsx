import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Waleed.AI Automation" },
      { name: "description", content: "Eight production-ready AI automation services: voice agents, SEO posting, social engagement, lead gen, and more." },
      { property: "og:title", content: "Services — Waleed.AI Automation" },
      { property: "og:description", content: "Eight production-ready AI automation services built for revenue." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-20 pb-16">
      <Reveal className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-primary">All Services</span>
        <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl">Every agent we build.</h1>
        <p className="mt-5 text-muted-foreground text-lg">From autonomous voice sales agents to SEO posting bots — explore the full Waleed.AI automation stack.</p>
      </Reveal>
      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.05}>
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
