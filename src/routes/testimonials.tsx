import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Star, Quote, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Testimonials — Waleed.AI Automation" },
      { name: "description", content: "Verified 5-star reviews from founders and operators who deployed Waleed.AI agents. Real ROI, real workflows replaced." },
      { property: "og:title", content: "Client Testimonials — Waleed.AI Automation" },
      { property: "og:description", content: "Verified 5-star reviews from founders worldwide." },
    ],
  }),
  component: TestimonialsPage,
});

const reviews = [
  { name: "Daniel Kerr", role: "CEO, NorthOps Logistics", country: "🇬🇧 UK", text: "Waleed's team replaced 3 full-time roles with one n8n workflow. The ROI was visible within the first week. His voice agent increased our lead conversion by 40% in two weeks — high-level n8n mastery." },
  { name: "Aisha Rahman", role: "Founder, BloomKart", country: "🇦🇪 UAE", text: "The Instagram comment-to-DM system pays for itself in a week. Conversion went from 1.2% to 6.8%. Set-and-forget — exactly what they promised." },
  { name: "Marco Bellini", role: "COO, EuroFreight SRL", country: "🇮🇹 Italy", text: "His Outlook AI now handles 80% of our quote negotiations end-to-end. Best ROI we've ever logged on any tooling investment. Period." },
  { name: "Priya Shah", role: "Head of Growth, FinNova", country: "🇮🇳 India", text: "Eight years of experience shows. Waleed shipped the entire CRIS revenue dashboard in two weeks — what other agencies quoted us 4 months for." },
  { name: "Kenji Tanaka", role: "Director, OmniMart Tokyo", country: "🇯🇵 Japan", text: "Content Auto-Pilot pushed our TikTok from zero to 240k followers in 90 days. Truly hands-off. We just wire in raw videos." },
  { name: "Sarah Mitchell", role: "Founder, ClearScope CRM", country: "🇺🇸 USA", text: "We hired Waleed after three other agencies failed. He delivered a working multi-agent system in 11 days. The man is a different breed." },
  { name: "Omar Faruq", role: "CMO, Halal Eats", country: "🇸🇦 KSA", text: "The calling agent closes deals while we sleep. Books revenue 24/7 in Arabic and English. Indistinguishable from a human rep." },
  { name: "Lena Vogel", role: "Ops Lead, Berlin AutoParts", country: "🇩🇪 Germany", text: "The lead-gen pipeline fills our CRM with 200+ enriched contacts per week. Sales team finally has more leads than they can call." },
  { name: "Carlos Mendes", role: "Founder, RioFit Studios", country: "🇧🇷 Brazil", text: "Meta Business Bot runs our entire DM funnel in Portuguese. 6x more booked sessions, zero added headcount. Worth every dollar." },
];

function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-20 pb-20">
      <Reveal className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-primary">Client Stories</span>
        <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl">What <span className="text-gradient">Clients Say</span>.</h1>
        <p className="mt-6 text-muted-foreground text-lg">300+ agents shipped. 27+ countries served. Verified 5-star reviews across Fiverr, Upwork & LinkedIn.</p>
        <div className="mt-6 flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="w-6 h-6 text-primary fill-primary drop-shadow-[0_0_8px_oklch(0.82_0.21_145/80%)]" />
          ))}
        </div>
        <div className="mt-2 text-sm text-muted-foreground">4.98 / 5.0 · across 300+ engagements</div>
      </Reveal>

      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.04} className="surface-card rounded-2xl p-7 hover:border-primary/60 transition-all flex flex-col">
            <Quote className="w-8 h-8 text-primary/40 mb-3" />
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="w-4 h-4 text-primary fill-primary drop-shadow-[0_0_6px_oklch(0.82_0.21_145/70%)]" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-foreground flex-1">"{r.text}"</p>
            <div className="mt-6 pt-5 border-t border-border">
              <div className="font-semibold text-sm">{r.name}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{r.role} · {r.country}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 surface-card rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Be the next success story.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">300+ founders trusted Waleed.AI to ship agents that move the revenue needle. Your turn.</p>
          <a href="https://wa.me/923707837631" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-base font-semibold glow-primary hover:scale-105 transition-transform">
            Book a Call <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
