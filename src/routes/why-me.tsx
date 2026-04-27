import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Clock, ShieldCheck, Workflow, Rocket, Users, Headphones, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/why-me")({
  head: () => ({
    meta: [
      { title: "Why Choose Waleed.AI — The Waleed Advantage" },
      { name: "description", content: "On-time delivery, 24/7 reliability, and complex n8n architecture that scales. Discover the Waleed Advantage." },
      { property: "og:title", content: "Why Choose Waleed.AI — The Waleed Advantage" },
      { property: "og:description", content: "On-time delivery, 24/7 reliability, scalable n8n architecture." },
    ],
  }),
  component: WhyMePage,
});

const advantages = [
  { icon: Clock, title: "Delivered Exactly On Time", desc: "Every project ships on the date we promise. No excuses, no scope-creep — milestones tracked publicly with you." },
  { icon: ShieldCheck, title: "24/7 Reliability", desc: "Agents are monitored around the clock. Auto-healing workflows, fail-over routing, and instant Slack alerts if anything drifts." },
  { icon: Workflow, title: "Complex n8n Architecture", desc: "Multi-branch logic, sub-workflows, retries, vector memory, and custom nodes — engineered to scale from 100 to 10M events/month." },
  { icon: Rocket, title: "Outcome-Driven Builds", desc: "We measure success in revenue, hours saved, and conversion lift — not in features delivered." },
  { icon: Users, title: "A Real Specialist Team", desc: "Four senior engineers (LLM, voice, integrations, ops). You get an agency's depth at a freelancer's velocity." },
  { icon: Headphones, title: "Lifetime Support Window", desc: "Every engagement includes ongoing optimization. APIs change, prompts drift — we keep your agents sharp forever." },
];

function WhyMePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-20 pb-20">
      <Reveal className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-primary">Why Choose Me</span>
        <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl">The <span className="text-gradient">Waleed Advantage</span>.</h1>
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
          Six reasons founders, operators, and agencies trust Waleed.AI to architect the AI systems that quietly run their business.
        </p>
      </Reveal>

      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advantages.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.05} className="surface-card rounded-2xl p-7 hover:border-primary/60 transition-all">
            <div className="w-12 h-12 rounded-xl border border-primary/40 bg-primary/10 flex items-center justify-center glow-sm">
              <a.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="mt-5 font-display font-semibold text-lg">{a.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 surface-card rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Ready to experience the advantage?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Book a 15-minute call. We'll diagnose the workflow worth automating first.</p>
          <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-base font-semibold glow-primary hover:scale-105 transition-transform">
            Book a Call <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
