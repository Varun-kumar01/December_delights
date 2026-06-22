import { Award, Coffee, Globe2, type LucideIcon } from "lucide-react";
import { Footer } from "@/components/layout/footer";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="bg-coffee-cream pt-28">
      <section className="container section-padding">
        <p className="text-sm font-semibold text-coffee-gold">About</p>
        <h1 className="mt-3 max-w-4xl font-serif text-5xl font-semibold md:text-7xl">December Delights is not just a cafe.</h1>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {([
            [Coffee, "Authentic flavours", "A menu culture built around comfort, precision, and memorable cafe moments."],
            [Award, "Real vibe only", "Hospitality, interiors, and service rituals shaped for community-led premium experiences."],
            [Globe2, "The bold leap", "International food standards and kitchen operations brought home for Indian growth markets."],
          ] as Array<[LucideIcon, string, string]>).map(([Icon, title, body]) => (
            <div key={title} className="border border-coffee-muted bg-white p-6">
              <Icon className="mb-8 size-7 text-coffee-gold" />
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-3 leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
