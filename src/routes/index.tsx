import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Row } from "@/components/Row";
import { rows } from "@/lib/movies";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Netflix — Watch TV Shows Online, Watch Movies Online" },
      {
        name: "description",
        content:
          "Watch Netflix films & TV programmes online or stream right to your smart TV, game console, PC, Mac, mobile, tablet and more.",
      },
      { property: "og:title", content: "Netflix" },
      {
        property: "og:description",
        content: "Unlimited films, TV programmes and more.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <div className="relative z-10 -mt-16 md:-mt-32 pb-20">
        {rows.map((r) => (
          <Row key={r.title} title={r.title} items={r.items} />
        ))}
      </div>
      <footer className="px-4 md:px-12 py-10 text-muted-foreground text-sm border-t border-border">
        <p className="mb-4">Questions? Call 000-800-919-1694</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
          {["FAQ", "Help Centre", "Account", "Media Centre", "Investor Relations", "Jobs", "Ways to Watch", "Terms of Use", "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us"].map(l => (
            <a key={l} href="#" className="hover:underline">{l}</a>
          ))}
        </div>
        <p>© 1997-2026 Netflix Clone — Demo UI</p>
      </footer>
    </div>
  );
}
