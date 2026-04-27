import { Search, MessagesSquare, PhoneCall, Video, Instagram, Mail, BarChart3, Users, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  workflow: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "seo-posting-agent",
    name: "SEO Posting Agent",
    short: "Autonomous SEO publishing across local & global directories.",
    tagline: "Rank everywhere, automatically.",
    description:
      "An autonomous keyword-based posting agent that continuously publishes optimized content to local and global directories, classifieds, and content platforms — building durable SEO authority while you sleep.",
    icon: Search,
    features: [
      "Keyword cluster discovery & intent mapping",
      "AI-generated, on-brand long-form posts",
      "Auto-distribution to 50+ local & global sites",
      "Daily indexing reports and ranking telemetry",
    ],
    workflow: ["Keyword Trigger", "Content Generator", "On-Page Optimizer", "Multi-Site Publisher", "Index & Rank Tracker"],
    stack: ["n8n", "OpenAI", "SerpAPI", "Google Search Console"],
  },
  {
    slug: "social-engagement",
    name: "Social Engagement AI",
    short: "Manual-style AI chat for Facebook Business & Telegram.",
    tagline: "Chats that feel human. Always on.",
    description:
      "Conversational agents trained on your brand voice that handle Facebook Business inboxes and Telegram channels with manual-style typing, delays, and emotional cadence — never robotic, always converting.",
    icon: MessagesSquare,
    features: [
      "Brand-tuned conversational style",
      "Human-like typing delays & emoji use",
      "Lead qualification & CRM hand-off",
      "Multilingual (English, Urdu, Arabic, more)",
    ],
    workflow: ["Inbound Message", "Intent Classifier", "Brand-Voice LLM", "Human-Style Reply", "CRM Sync"],
    stack: ["Make.com", "Meta Graph API", "Telegram Bot API", "GPT-4o"],
  },
  {
    slug: "calling-agent",
    name: "The Calling Agent",
    short: "Real human-voice AI that scans products and closes sales by phone.",
    tagline: "Sales calls — fully autonomous.",
    description:
      "A real human-voice AI that scans your website and product catalog, calls leads, negotiates rates and handling charges, answers objections, and closes deals end-to-end — indistinguishable from a top-tier sales rep.",
    icon: PhoneCall,
    features: [
      "Studio-grade neural voice cloning",
      "Real-time product & rate lookup",
      "Objection handling & negotiation logic",
      "Call recordings, transcripts, and CRM logs",
    ],
    workflow: ["Lead Imported", "Site & Product Scan", "Voice Agent Dial", "Live Negotiation", "Deal Closed → CRM"],
    stack: ["ElevenLabs", "Twilio", "Vapi", "n8n"],
  },
  {
    slug: "content-auto-pilot",
    name: "Content Auto-Pilot",
    short: "TikTok & YouTube auto-uploaders with AI captions.",
    tagline: "Post everywhere. Effortlessly.",
    description:
      "Fetches videos from any source, generates SEO-loaded captions, hashtags, and thumbnails, then auto-uploads to TikTok and YouTube on a schedule that maximizes reach in your niche.",
    icon: Video,
    features: [
      "Auto-fetch from Drive, Dropbox, or RSS",
      "AI captions, hashtags, and thumbnails",
      "Optimal-time posting per platform",
      "Performance analytics dashboard",
    ],
    workflow: ["Video Source", "AI Caption + Hashtags", "Thumbnail Generator", "Scheduler", "Multi-Platform Upload"],
    stack: ["n8n", "TikTok API", "YouTube API", "OpenAI"],
  },
  {
    slug: "meta-growth",
    name: "Meta Growth Engine",
    short: "Instagram comment-to-DM automation with instant link delivery.",
    tagline: "Turn comments into customers.",
    description:
      "When users comment a trigger keyword on your Instagram posts or reels, they instantly receive a personalized DM with the right link, lead magnet, or product — at scale, with zero manual effort.",
    icon: Instagram,
    features: [
      "Keyword-triggered DM delivery",
      "Personalized message templates",
      "Story mention & reel triggers",
      "Conversion tracking per post",
    ],
    workflow: ["Comment Detected", "Keyword Match", "DM Composer", "Link Delivery", "Conversion Tracking"],
    stack: ["Meta Graph API", "Make.com", "ManyChat", "n8n"],
  },
  {
    slug: "enterprise-email-ai",
    name: "Enterprise Email AI",
    short: "Outlook agent that reads PDFs, negotiates, and sends quotes.",
    tagline: "Your inbox, fully autonomous.",
    description:
      "An Outlook-integrated agent that parses incoming PDFs, analyzes rates, negotiates manually with brand-aware language, and sends back proposals and attachments — handling the full B2B email workflow.",
    icon: Mail,
    features: [
      "PDF & spreadsheet parsing",
      "Rate analysis & negotiation logic",
      "Auto-attached proposals & invoices",
      "Audit trail of every reply",
    ],
    workflow: ["Email Inbound", "PDF Parser", "Rate Analyzer", "Negotiation LLM", "Reply + Attachments"],
    stack: ["Microsoft Graph", "n8n", "GPT-4o", "DocParser"],
  },
  {
    slug: "cris",
    name: "CRIS — Conversation Revenue Intelligence",
    short: "Analyze lead quality and maximize ROI per conversation.",
    tagline: "Know which conversations make money.",
    description:
      "CRIS ingests every chat, call, and email across your channels, scores lead quality, predicts close probability, and surfaces the exact moments where revenue is won or lost — turning conversations into a measurable revenue engine.",
    icon: BarChart3,
    features: [
      "Cross-channel conversation ingestion",
      "Lead scoring & close probability",
      "Revenue attribution per agent",
      "Live coaching insights",
    ],
    workflow: ["Channel Ingestion", "Transcript Analysis", "Lead Scoring", "Revenue Attribution", "Insights Dashboard"],
    stack: ["n8n", "Pinecone", "OpenAI", "Looker Studio"],
  },
  {
    slug: "lead-gen",
    name: "Lead Gen Systems",
    short: "Integrated Facebook + website lead extraction pipeline.",
    tagline: "Pipeline on auto-fill.",
    description:
      "Unified lead extraction from Facebook Lead Ads, public groups, and any website with public contact data — enriched, deduplicated, and pushed straight into your CRM ready for outreach.",
    icon: Users,
    features: [
      "Facebook Lead Ads & group extraction",
      "Website contact discovery",
      "Email & phone enrichment",
      "Auto-dedupe & CRM push",
    ],
    workflow: ["Source Scrape", "Enrichment", "Dedupe Engine", "Score & Tag", "CRM Push"],
    stack: ["Apify", "n8n", "Hunter.io", "HubSpot"],
  },
];
