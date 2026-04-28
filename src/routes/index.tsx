import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Star, Briefcase, Linkedin, MessageCircle, Mail } from "lucide-react";
import heroImg from "@/assets/hero-nodes.jpg";
import networkImg from "@/assets/network-visual.jpg";
import founderImg from "@/assets/founder-waleed.jpg";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import { Testimonials } from "@/components/Testimonials";
import { FloatingNodes } from "@/components/FloatingNodes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Waleed.AI — 8 Years of Elite AI Automation" },
      { name: "description", content: "Voice agents, SEO posting, social engagement, and multi-agent ecosystems. 300+ agents delivered by Waleed Saleem." },
      { property: "og:title", content: "Waleed.AI — 8 Years of Elite AI Automation" },
      { property: "og:description", content: "Voice agents, SEO posting, social engagement, and multi-agent ecosystems. 300+ agents delivered." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="" width={1920} height={1280} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/75 to-background" />
        </div>
        <div className="absolute inset-0 grid-pattern opacity-30 -z-10" />
        <FloatingNodes />

        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-32 md:pt-32 md:pb-40 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Sparkles className="w-3.5 h-3.5" /> 8 Years · 300+ Agents · Team of 4
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight"
          >
            <span className="block">AI Automation</span>
            <span className="block text-gradient">n8n Expert.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            8 Years of industry experience · 300+ Delivered Agents · Leading a Team of 4 Experts.
            Voice AI, SEO autopilot, social engagement, and revenue intelligence — engineered end-to-end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold glow-primary hover:scale-105 transition-transform">
              Book a Call <ArrowRight className="w-4 h-4" />
            </a>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur px-7 py-3.5 text-sm font-medium hover:border-primary/60 transition-colors">
              Explore Services
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs text-muted-foreground uppercase tracking-widest"
          >
            <span className="flex items-center gap-2"><Star className="w-4 h-4 text-primary" /> Top-Rated · Fiverr</span>
            <span className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-primary" /> Top-Rated · Upwork</span>
            <span className="flex items-center gap-2"><Linkedin className="w-4 h-4 text-primary" /> LinkedIn Verified</span>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-6 -mt-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { n: 300, s: "+", label: "Agents Delivered" },
            { n: 8, s: " yrs", label: "Industry Experience" },
            { n: 99, s: "%", label: "Automation Accuracy" },
            { n: 4, s: "", label: "Expert Team Members" },
          ].map((s) => (
            <Reveal key={s.label} className="surface-card rounded-2xl p-6 text-center">
              <div className="font-display text-3xl md:text-5xl font-bold text-gradient">
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div className="mt-2 text-xs md:text-sm text-muted-foreground uppercase tracking-wider">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FOUNDER */}
      <section className="mx-auto max-w-7xl px-6 mt-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-6 bg-primary/25 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden border border-primary/30 shadow-[0_30px_80px_-20px_oklch(0.82_0.21_145/30%)]">
                <img src={founderImg} alt="Waleed Saleem — Founder of Waleed.AI Automation" width={1024} height={1024} loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="text-xs uppercase tracking-widest text-primary">About the Founder</span>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">AI Automation Expert <br/>& <span className="text-gradient">n8n Specialist</span>.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              I am <strong className="text-foreground">Waleed</strong>, leading an elite team of 4 experts with <strong className="text-foreground">8 years</strong> of industry experience. We build high-end AI ecosystems that run on autopilot with n8n workflows. With <strong className="text-foreground">4 years</strong> of top-rated service on Fiverr (M Waleed), Upwork (Waleed Gujjar), and LinkedIn (Waleed Saleem), we have delivered <strong className="text-foreground">300+ autonomous agents</strong>.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="surface-card rounded-2xl p-4 flex items-center gap-3 hover:border-primary/60 transition-all group">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center glow-sm">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">WhatsApp</div>
                  <div className="text-sm font-semibold group-hover:text-primary transition-colors">+92 370 7837631</div>
                </div>
              </a>
              <a href="mailto:waleedgujjar205@gmail.com" className="surface-card rounded-2xl p-4 flex items-center gap-3 hover:border-primary/60 transition-all group">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center glow-sm">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</div>
                  <div className="text-sm font-semibold group-hover:text-primary transition-colors break-all">waleedgujjar205@gmail.com</div>
                </div>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 mt-32">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-primary">What We Build</span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">A complete agent ecosystem.</h2>
          <p className="mt-4 text-muted-foreground">Eight production-ready automation systems. Each one engineered to take a critical workflow off your team's plate.</p>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-6 mt-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary">Why Waleed.AI</span>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">Built by operators. <br/>Trusted by founders.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              4+ years top-rated on Fiverr (M Waleed), Upwork (Waleed Gujjar), and verified on LinkedIn (Waleed Saleem). A four-person specialist team has shipped 300+ live agents across SaaS, e-commerce, logistics, and B2B services.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "End-to-end deployment — design, build, ship, monitor",
                "Custom-trained on your brand, products, and pricing",
                "n8n + Make.com workflows you actually own",
                "Lifetime support window on every engagement",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
              <img src={networkImg} alt="Neon n8n automation network visualization" width={1280} height={853} loading="lazy" className="relative rounded-3xl border border-border" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 mt-32">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-primary">Client Stories</span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl">Results that speak for themselves.</h2>
        </Reveal>
        <Testimonials />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 mt-32">
        <Reveal className="surface-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="relative">
            <h2 className="font-display font-bold text-3xl md:text-5xl">Ready to deploy your first agent?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Tell us your workflow. We'll send back a deployment plan within 24 hours.</p>
            <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-base font-semibold glow-primary hover:scale-105 transition-transform">
              WhatsApp Waleed Now <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
