import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { Award, Globe, Users, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Waleed.AI Automation" },
      { name: "description", content: "Meet Waleed Saleem and the four-person Waleed.AI team. 8 years of automation experience, 300+ agents shipped." },
      { property: "og:title", content: "About — Waleed.AI Automation" },
      { property: "og:description", content: "8 years building autonomous AI for businesses worldwide." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-20 pb-16">
      <Reveal className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-primary">About</span>
        <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl">Eight years. <br/>Three hundred agents. <br/>One mission.</h1>
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
          Waleed.AI is a four-person automation studio led by <strong className="text-foreground">Waleed Saleem</strong>, building production-grade AI agents for founders, operators, and growth teams who need workflows that actually run themselves.
        </p>
      </Reveal>

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { i: Award, n: 8, s: "", l: "Years experience" },
          { i: Zap, n: 300, s: "+", l: "Agents shipped" },
          { i: Users, n: 4, s: "", l: "Specialist team" },
          { i: Globe, n: 27, s: "+", l: "Countries served" },
        ].map((s) => (
          <Reveal key={s.l} className="surface-card rounded-2xl p-6 text-center">
            <s.i className="w-6 h-6 text-primary mx-auto mb-3" />
            <div className="font-display text-3xl font-bold text-gradient"><Counter to={s.n} suffix={s.s} /></div>
            <div className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">{s.l}</div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 surface-card rounded-3xl p-10 md:p-14">
        <h2 className="font-display font-bold text-3xl mb-6">Trusted across every major platform.</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Fiverr</div>
            <div className="mt-1 font-semibold">M Waleed</div>
            <div className="text-sm text-muted-foreground mt-2">Top-Rated Seller · 4+ years</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Upwork</div>
            <div className="mt-1 font-semibold">Waleed Gujjar</div>
            <div className="text-sm text-muted-foreground mt-2">Top-Rated Plus · Long-term clients</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-primary">LinkedIn</div>
            <div className="mt-1 font-semibold">Waleed Saleem</div>
            <div className="text-sm text-muted-foreground mt-2">Verified · 8 years industry</div>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-20">
        <h2 className="font-display font-bold text-3xl mb-8">How we work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Discovery", d: "We map your existing workflow, identify the bottleneck, and write the success metric upfront." },
            { n: "02", t: "Build", d: "Custom n8n / Make.com workflows trained on your data. Deployed in days, not months." },
            { n: "03", t: "Optimize", d: "We monitor, A/B test, and refine until the agent outperforms its human-only baseline." },
          ].map((p) => (
            <div key={p.n} className="surface-card rounded-2xl p-6">
              <div className="font-mono text-primary text-sm">{p.n}</div>
              <div className="mt-2 font-display font-semibold text-lg">{p.t}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
