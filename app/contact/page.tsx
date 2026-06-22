import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Footer } from "@/components/layout/footer";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="bg-coffee-cream pt-28">
      <section className="container section-padding grid gap-12 md:grid-cols-[.8fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-coffee-gold">Contact</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold md:text-7xl">Talk to the franchise team.</h1>
          <div className="mt-8 grid gap-4 text-muted-foreground">
            <span className="flex items-center gap-3"><Mail className="size-5 text-coffee-gold" /> hello@decemberdelights.example</span>
            <span className="flex items-center gap-3"><Phone className="size-5 text-coffee-gold" /> +91 90000 00000</span>
            <span className="flex items-center gap-3"><MapPin className="size-5 text-coffee-gold" /> Bengaluru, India</span>
          </div>
        </div>
        <form className="grid gap-4 border border-coffee-muted bg-white p-6">
          <Input placeholder="Name" />
          <Input type="email" placeholder="Email" />
          <Input placeholder="City" />
          <Textarea rows={6} placeholder="Tell us about your interest" />
          <Button type="button">Send Message</Button>
        </form>
      </section>
      <Footer />
    </main>
  );
}
