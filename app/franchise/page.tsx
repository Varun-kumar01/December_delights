import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/footer";

export const metadata = { title: "Franchise" };

export default function FranchisePage() {
  return (
    <main className="bg-coffee-cream pt-28">
      <section className="container section-padding grid gap-12 md:grid-cols-[1fr_.85fr]">
        <div>
          <p className="text-sm font-semibold text-coffee-gold">Franchise</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold md:text-7xl">Brew your own December Delights legacy.</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            December Delights supports qualified operators with marketing support, technical support, complete cafe setup, document workflows, and digital application tracking.
          </p>
          <Button asChild className="mt-8 h-12 px-5">
            <Link href="/franchise/apply">Start Application</Link>
          </Button>
        </div>
        <div className="grid gap-4">
          {["City tier evaluation", "Investment capacity review", "Document verification", "Status-managed onboarding"].map((item) => (
            <div key={item} className="flex items-center gap-3 border border-coffee-muted bg-white p-5">
              <CheckCircle2 className="size-5 text-coffee-gold" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
