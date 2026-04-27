import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, Briefcase, Star, Zap } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-border bg-background/60">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/40 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-lg">Waleed<span className="text-primary">.AI</span></span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Elite automation & multi-agent ecosystems. 8 years of industry experience deploying autonomous AI for businesses worldwide.
          </p>
          <a
            href="https://wa.me/923707837631"
            className="inline-flex items-center gap-2 mt-6 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium glow-sm hover:glow-primary transition-all"
          >
            WhatsApp: +92 370 7837631
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-foreground">Navigate</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/services" className="hover:text-primary">All Services</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-foreground">Connect</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary"><Linkedin className="w-4 h-4" /> LinkedIn — Waleed Saleem</a></li>
            <li><a href="https://www.fiverr.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary"><Star className="w-4 h-4" /> Fiverr — M Waleed</a></li>
            <li><a href="https://www.upwork.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary"><Briefcase className="w-4 h-4" /> Upwork — Waleed Gujjar</a></li>
            <li><a href="mailto:waleedgujjar205@gmail.com" className="flex items-center gap-2 hover:text-primary"><Mail className="w-4 h-4" /> waleedgujjar205@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Waleed.AI Automation. All rights reserved.
      </div>
    </footer>
  );
}
