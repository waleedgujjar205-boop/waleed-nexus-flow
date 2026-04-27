import { Star } from "lucide-react";
import { useEffect, useState } from "react";

const reviews = [
  { name: "Daniel Kerr", role: "CEO, NorthOps Logistics", text: "Waleed's voice agent doubled our sales in 30 days. The calls are indistinguishable from a real rep.", rating: 5 },
  { name: "Aisha Rahman", role: "Founder, BloomKart", text: "The Instagram comment-to-DM system pays for itself in a week. Conversion went from 1.2% to 6.8%.", rating: 5 },
  { name: "Marco Bellini", role: "COO, EuroFreight SRL", text: "His Outlook AI now handles 80% of our quote negotiations. Best ROI we've ever logged.", rating: 5 },
  { name: "Priya Shah", role: "Head of Growth, FinNova", text: "Eight years of experience shows. Waleed shipped the entire CRIS dashboard in two weeks.", rating: 5 },
  { name: "Kenji Tanaka", role: "Director, OmniMart Tokyo", text: "Content Auto-Pilot pushed our TikTok from zero to 240k followers. Truly hands-off.", rating: 5 },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="surface-card rounded-3xl p-10 text-center min-h-[260px] flex flex-col justify-center">
        <div className="flex justify-center gap-1 mb-5">
          {Array.from({ length: reviews[i].rating }).map((_, k) => (
            <Star key={k} className="w-5 h-5 text-primary fill-primary" />
          ))}
        </div>
        <p className="text-lg md:text-xl leading-relaxed mb-6 text-foreground">"{reviews[i].text}"</p>
        <div>
          <div className="font-semibold">{reviews[i].name}</div>
          <div className="text-sm text-muted-foreground">{reviews[i].role}</div>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {reviews.map((_, k) => (
          <button
            key={k}
            onClick={() => setI(k)}
            aria-label={`Review ${k + 1}`}
            className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-2 bg-muted"}`}
          />
        ))}
      </div>
    </div>
  );
}
