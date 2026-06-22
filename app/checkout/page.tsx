export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-coffee-cream pt-28">
      <section className="container py-12">
        <h1 className="font-serif text-5xl font-semibold">Checkout</h1>
        <p className="mt-4 text-muted-foreground">Payment provider checkout will reuse the payment model and gateway metadata fields.</p>
      </section>
    </main>
  );
}
