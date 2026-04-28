import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Star, Quote, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "What Clients Say — Waleed.AI Automation" },
      { name: "description", content: "Verified 5-star reviews from founders and operators who deployed Waleed.AI n8n agents. Real ROI, real workflows replaced." },
      { property: "og:title", content: "What Clients Say — Waleed.AI Automation" },
      { property: "og:description", content: "Verified 5-star reviews from founders worldwide." },
    ],
  }),
  component: TestimonialsPage,
});

const reviews = [
  { name: "Sarah Mitchell", role: "CEO, GrowthPulse Marketing", text: "Waleed's n8n workflow replaced 3 full-time roles and saved us thousands every single month. Shipped in 11 days after three other agencies failed." },
  { name: "Daniel Kerr", role: "CEO, NorthOps Logistics", text: "His voice agent increased our lead conversion by 40% in two weeks. High-level n8n mastery — the ROI was visible within the first week." },
  { name: "Aisha Rahman", role: "Founder, BloomKart", text: "The Instagram comment-to-DM system pays for itself in a week. Conversion went from 1.2% to 6.8%. Set-and-forget — exactly what was promised." },
  { name: "Marco Bellini", role: "COO, EuroFreight SRL", text: "His Outlook AI now handles 80% of our quote negotiations end-to-end. Best ROI we've ever logged on any tooling investment. Period." },
  { name: "Priya Shah", role: "Head of Growth, FinNova", text: "Eight years of experience shows. Waleed shipped the entire CRIS revenue dashboard in two weeks — what other agencies quoted us 4 months for." },
  { name: "Kenji Tanaka", role: "Director, OmniMart Tokyo", text: "Content Auto-Pilot pushed our TikTok from zero to 240k followers in 90 days. Truly hands-off automation. We just wire in raw videos." },
  { name: "Omar Faruq", role: "CMO, Halal Eats", text: "The calling agent closes deals while we sleep. Books revenue 24/7 in Arabic and English. Indistinguishable from a human sales rep." },
  { name: "Lena Vogel", role: "Ops Lead, Berlin AutoParts", text: "The lead-gen pipeline fills our CRM with 200+ enriched contacts per week. Sales team finally has more leads than they can call." },
  { name: "Carlos Mendes", role: "Founder, RioFit Studios", text: "Meta Business Bot runs our entire DM funnel in Portuguese. 6x more booked sessions, zero added headcount. Worth every dollar spent." },
];

function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-20 pb-24">
      <Reveal className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] text-primary">Client Stories</span>
        <h1 className="mt-4 font-display font-bold text-4xl md:text-6xl text-white">
          What <span className="text-gradient">Clients Say</span>
        </h1>
        <p className="mt-6 text-muted-foreground text-lg">
          300+ AI agents shipped. 27+ countries served. Verified 5-star reviews across Fiverr, Upwork & LinkedIn.
        </p>
        <div className="mt-6 flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="w-6 h-6 text-primary fill-primary drop-shadow-[0_0_10px_oklch(0.82_0.21_145/80%)]" />
          ))}
        </div>
        <div className="mt-2 text-sm text-muted-foreground">4.98 / 5.0 · across 300+ engagements</div>
      </Reveal>

      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <Reveal
            key={r.name}
            delay={i * 0.06}
            className="relative surface-card rounded-2xl p-7 hover:border-primary/60 hover:shadow-[0_0_30px_oklch(0.82_0.21_145/20%)] transition-all flex flex-col overflow-hidden group"
          >
            <Quote className="absolute top-5 right-5 w-9 h-9 text-primary/30 group-hover:text-primary/60 transition-colors" />

            <div className="flex gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star
                  key={k}
                  className="w-4 h-4 text-primary fill-primary drop-shadow-[0_0_6px_oklch(0.82_0.21_145/80%)]"
                />
              ))}
            </div>

            <p className="text-[15px] leading-relaxed text-foreground/90 flex-1 pr-6">
              "{r.text}"
            </p>

            <div className="mt-6 pt-5 border-t border-border/60">
              <div className="font-semibold text-white">{r.name}</div>
              <div className="text-xs text-muted-foreground mt-1 tracking-wide">{r.role}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 surface-card rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">Be the next success story.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            300+ founders trusted Waleed.AI to ship agents that move the revenue needle. Your turn.
          </p>
          <a
            href="https://wa.me/923707837631"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 text-base font-semibold glow-primary hover:scale-105 transition-transform"
          >
            Book a Call <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
