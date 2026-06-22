import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/footer";

export const metadata = { title: "Products" };

const products = [
  ["Estate Espresso", "Single-origin espresso roast", "₹899"],
  ["Latte Gold Blend", "Balanced milk beverage blend", "₹799"],
  ["Cold Brew Reserve", "Slow-steeped premium roast", "₹999"],
];

export default function ProductsPage() {
  return (
    <main className="bg-coffee-cream pt-28">
      <section className="container section-padding">
        <p className="text-sm font-semibold text-coffee-gold">Products</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold md:text-7xl">Signature tastes from the December Delights menu.</h1>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {products.map(([name, desc, price]) => (
            <div key={name} className="border border-coffee-muted bg-white p-6">
              <div className="aspect-[4/3] bg-[url('/hero-bg.png')] bg-cover bg-center" />
              <h2 className="mt-5 text-xl font-semibold">{name}</h2>
              <p className="mt-2 text-muted-foreground">{desc}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-semibold">{price}</span>
                <Button size="sm"><ShoppingCart className="mr-2 size-4" />Add</Button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
