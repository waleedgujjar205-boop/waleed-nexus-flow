import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { Mail, MessageCircle, Linkedin, Briefcase, Star, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Waleed.AI Automation" },
      { name: "description", content: "Reach Waleed.AI on WhatsApp, email, LinkedIn, Fiverr, or Upwork. Reply within 24 hours." },
      { property: "og:title", content: "Contact — Waleed.AI Automation" },
      { property: "og:description", content: "Get in touch. Reply within 24 hours." },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { icon: MessageCircle, label: "WhatsApp", value: "+92 370 7837631", href: "https://wa.me/923707837631", note: "Fastest reply (≤ 1 hour)" },
  { icon: Mail, label: "Email", value: "waleedgujjar205@gmail.com", href: "mailto:waleedgujjar205@gmail.com", note: "Detailed briefs welcome" },
  { icon: Linkedin, label: "LinkedIn", value: "Waleed Saleem", href: "https://www.linkedin.com/", note: "Verified professional profile" },
  { icon: Star, label: "Fiverr", value: "M Waleed", href: "https://www.fiverr.com/", note: "Top-Rated Seller" },
  { icon: Briefcase, label: "Upwork", value: "Waleed Gujjar", href: "https://www.upwork.com/", note: "Top-Rated Plus" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", project: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.project}`);
    window.location.href = `mailto:waleedgujjar205@gmail.com?subject=${encodeURIComponent("New project — " + form.name)}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-6 pt-20 pb-16">
      <Reveal className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-primary">Contact</span>
        <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl">Let's build your agent.</h1>
        <p className="mt-5 text-muted-foreground text-lg">Pick your channel. We reply within 24 hours, every time.</p>
      </Reveal>

      <div className="mt-16 grid sm:grid-cols-2 gap-5">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.05}>
            <a href={c.href} target="_blank" rel="noopener noreferrer" className="block surface-card rounded-2xl p-6 hover:border-primary/60 transition-all hover:-translate-y-1">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <c.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                  <div className="font-semibold mt-0.5">{c.value}</div>
                </div>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">{c.note}</div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 surface-card rounded-3xl p-8 md:p-10">
        <h2 className="font-display font-bold text-2xl md:text-3xl">Tell us about your project.</h2>
        <p className="mt-2 text-muted-foreground">Fill the form — we'll send back a deployment plan within 24 hours.</p>
        <form onSubmit={onSubmit} className="mt-8 grid gap-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition" placeholder="Your full name" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition" placeholder="you@company.com" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Project Description</label>
            <textarea required rows={5} value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} className="mt-2 w-full rounded-xl bg-input/60 border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none" placeholder="Which workflow do you want to automate? Volume, tools, timeline…" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold glow-primary hover:scale-105 transition-transform">
              <Send className="w-4 h-4" /> Send Project Brief
            </button>
            {sent && (
              <span className="inline-flex items-center gap-2 text-sm text-primary">
                <CheckCircle2 className="w-4 h-4" /> Opening your mail client…
              </span>
            )}
          </div>
        </form>
      </Reveal>

      <Reveal className="mt-10 surface-card rounded-3xl p-10 text-center">
        <h2 className="font-display font-bold text-2xl md:text-3xl">Prefer to talk now?</h2>
        <p className="mt-3 text-muted-foreground">Tap WhatsApp — Waleed personally answers most messages within the hour.</p>
        <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-base font-semibold glow-primary hover:scale-105 transition-transform">
          <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
        </a>
      </Reveal>
    </div>
  );
}
