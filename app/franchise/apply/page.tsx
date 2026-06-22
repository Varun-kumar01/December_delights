import { FranchiseApplicationForm } from "@/components/forms/franchise-application-form";

export const metadata = {
  title: "Apply for Franchise",
};

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-coffee-cream pt-28">
      <section className="container py-12">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold text-coffee-gold">Franchise application</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold md:text-6xl">Apply to operate December Delights.</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">Complete the six-step application to help our team evaluate city fit, investment capacity, documents, and payment readiness.</p>
        </div>
        <FranchiseApplicationForm />
      </section>
    </main>
  );
}
