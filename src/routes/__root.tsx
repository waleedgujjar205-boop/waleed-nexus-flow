import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground glow-sm hover:glow-primary transition-all">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Waleed.AI — Elite Automation & Multi-Agent Ecosystems" },
      { name: "description", content: "8 years of automation experience. Voice AI, SEO posting, social engagement, lead gen, and multi-agent ecosystems built by Waleed Saleem." },
      { name: "author", content: "Waleed Saleem" },
      { property: "og:title", content: "Waleed.AI — Elite Automation & Multi-Agent Ecosystems" },
      { property: "og:description", content: "8 years of automation experience. Voice AI, SEO posting, social engagement, lead gen, and multi-agent ecosystems built by Waleed Saleem." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Waleed.AI — Elite Automation & Multi-Agent Ecosystems" },
      { name: "twitter:description", content: "8 years of automation experience. Voice AI, SEO posting, social engagement, lead gen, and multi-agent ecosystems built by Waleed Saleem." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/07024f2a-b389-4a8b-aa6a-652d5d1901eb/id-preview-5cda9be9--14b44519-45b6-4770-94d0-972c0ea1aa7f.lovable.app-1777322070301.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/07024f2a-b389-4a8b-aa6a-652d5d1901eb/id-preview-5cda9be9--14b44519-45b6-4770-94d0-972c0ea1aa7f.lovable.app-1777322070301.png" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
