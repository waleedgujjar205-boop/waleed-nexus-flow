import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Skills" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/why-me", label: "Why Me" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/40 flex items-center justify-center glow-sm group-hover:glow-primary transition-all">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base tracking-tight">Waleed<span className="text-primary">.AI</span></div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Automation</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
              activeProps={{ className: "text-primary text-sm" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          <a
            href="https://wa.me/923707837631"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium glow-sm hover:glow-primary transition-all"
          >
            Book a Call
          </a>
        </nav>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95">
          <div className="px-6 py-4 flex flex-col gap-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-sm" onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <a href="https://wa.me/923707837631" className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm text-center">
              WhatsApp Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
