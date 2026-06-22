import Link from "next/link";
import Image from "next/image";
import { Globe2, Mail, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-coffee-espresso py-14 text-coffee-cream">
      <div className="container grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="block" aria-label="December Delights home">
            <Image src="/logo-text.png" alt="December Delights" width={2432} height={1532} className="w-56" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-coffee-cream/68">
            Not just a cafe. A community-led food and coffee experience built on real vibe, authentic flavours, and franchise-ready culture.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-coffee-latte">Company</h3>
          <div className="mt-4 grid gap-3 text-sm text-coffee-cream/72">
            <Link href="/about">About</Link>
            <Link href="/franchise">Franchise</Link>
            <Link href="/products">Products</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-coffee-latte">Platform</h3>
          <div className="mt-4 grid gap-3 text-sm text-coffee-cream/72">
            <Link href="/portal">Applicant Portal</Link>
            <Link href="/admin">Admin Dashboard</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/checkout">Checkout</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-coffee-latte">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-coffee-cream/72">
            <span className="flex items-center gap-2">
              <Mail className="size-4" /> hello@decemberdelights.example
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="size-4" /> Bengaluru, India
            </span>
            <span className="flex items-center gap-3 pt-2 text-coffee-latte">
              <Globe2 className="size-5" />
              <MessageCircle className="size-5" />
            </span>
          </div>
        </div>
      </div>
      <div className="container mt-10 border-t border-white/10 pt-6 text-xs text-coffee-cream/50">
        &copy; {new Date().getFullYear()} December Delights. NOT JUST A CAFE.
      </div>
    </footer>
  );
}
