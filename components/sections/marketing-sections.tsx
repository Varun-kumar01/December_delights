"use client";

import { BarChart3, CheckCircle2, ClipboardCheck, CreditCard, FileText, LineChart, ShieldCheck, Sparkles, Store, UploadCloud, UsersRound } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/sections/reveal";

const benefits = [
  { icon: Store, title: "Complete cafe setup", body: "Launch guidance for site planning, interiors, kitchen operations, menu systems, and staffing." },
  { icon: LineChart, title: "Community momentum", body: "A growing 130k+ family, real moments, and a social-first cafe culture operators can build on." },
  { icon: UsersRound, title: "Marketing support", body: "Campaign playbooks, launch content, and local growth support shaped around the December Delights vibe." },
  { icon: ShieldCheck, title: "Technical support", body: "Digital workflows for applications, documents, status tracking, payments, and admin operations." },
];

const process = [
  { icon: FileText, title: "Apply", body: "Submit personal, business, investment, and location details." },
  { icon: UploadCloud, title: "Upload", body: "Attach Aadhaar, PAN, bank statement, address proof, and identity proof." },
  { icon: ClipboardCheck, title: "Review", body: "Admin teams verify documents, evaluate fit, and request clarifications." },
  { icon: CreditCard, title: "Reserve", body: "Complete the application payment and move toward commercial onboarding." },
];

export function AboutBrand() {
  return (
    <section className="section-padding bg-coffee-cream">
      <Reveal className="container grid items-center gap-12 md:grid-cols-[.95fr_1.05fr]">
        <div>
          <p className="text-sm font-semibold text-coffee-gold">Our community</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold md:text-6xl">130k+ family. Real vibe only.</h2>
        </div>
        <p className="text-lg leading-8 text-muted-foreground">
          December Delights was never meant to be just another cafe. Built from hands-on international food experience and bold Indian ambition, it has grown into a movement around unscripted joy, authentic flavours, and memories made daily.
        </p>
      </Reveal>
    </section>
  );
}

export function FranchiseBenefits() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <Reveal>
          <p className="text-sm font-semibold text-coffee-gold">Franchise benefits</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold md:text-6xl">Bring the unmistakable vibe to your city.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <Reveal key={item.title}>
              <Card className="h-full rounded-lg border-coffee-muted bg-coffee-cream/55 shadow-none">
                <CardHeader>
                  <item.icon className="mb-3 size-7 text-coffee-gold" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="leading-6 text-muted-foreground">{item.body}</CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InvestmentOpportunity() {
  return (
    <section className="section-padding bg-coffee-brown text-coffee-cream">
      <Reveal className="container grid gap-10 md:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold text-coffee-latte">Brew your own legacy</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold md:text-6xl">We have perfected the blend. Now it is your turn to serve it.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {["50L-1Cr", "1Cr-2Cr", "2Cr+"].map((range) => (
            <div key={range} className="border border-white/12 bg-white/8 p-5">
              <BarChart3 className="mb-6 size-6 text-coffee-latte" />
              <div className="text-2xl font-semibold">{range}</div>
              <p className="mt-2 text-sm leading-6 text-coffee-cream/68">Mapped to city tier, site format, and launch readiness.</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function FranchiseProcess() {
  return (
    <section className="section-padding bg-coffee-cream">
      <div className="container">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold text-coffee-gold">Begin the journey</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold md:text-6xl">Clear steps from interest to approval.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {process.map((item, index) => (
            <Reveal key={item.title}>
              <div className="h-full border border-coffee-muted bg-white p-6">
                <div className="mb-8 flex items-center justify-between">
                  <item.icon className="size-7 text-coffee-gold" />
                  <span className="text-sm text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <Reveal className="container grid gap-8 md:grid-cols-[.8fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-coffee-gold">Real moments</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold md:text-6xl">The vibe is real.</h2>
        </div>
        <div className="grid gap-4">
          {["Unscripted joy, authentic flavours, and memories made here.", "Made with love, crafted daily, and built for a community that keeps coming back.", "The franchise journey feels clear, modern, and true to the December Delights culture."].map((quote) => (
            <div key={quote} className="border-l-2 border-coffee-gold bg-coffee-cream p-5 text-lg leading-8">
              “{quote}”
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="bg-coffee-espresso py-16 text-coffee-cream">
      <Reveal className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <Sparkles className="mb-4 size-7 text-coffee-latte" />
          <h2 className="font-serif text-4xl font-semibold">We are growing. Grow with us.</h2>
          <p className="mt-3 max-w-xl text-coffee-cream/68">Start your franchise application and track every step through the applicant portal.</p>
        </div>
        <a href="/franchise/apply" className="inline-flex h-12 items-center justify-center bg-coffee-latte px-5 text-sm font-semibold text-coffee-espresso transition hover:bg-coffee-gold">
          Begin the Journey
          <CheckCircle2 className="ml-2 size-4" />
        </a>
      </Reveal>
    </section>
  );
}
