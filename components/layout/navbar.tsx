"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, UserRound } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/franchise", label: "Franchise" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 120);
  });

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-coffee-espresso/88 text-coffee-cream backdrop-blur-xl"
    >
      <nav className="container flex h-20 items-center justify-between">
        <Link
          href="/"
          className="relative block size-14 overflow-hidden"
          aria-label="December Delights home"
        >
          <Image
            src="/logo-icon-nav.png"
            alt=""
            fill
            sizes="56px"
            className="object-contain"
          />
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-coffee-cream/76 transition hover:text-coffee-latte">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" className="text-coffee-cream hover:bg-white/10 hover:text-coffee-cream">
            <Link href="/portal">
              <UserRound className="mr-2 size-4" />
              Portal
            </Link>
          </Button>
          <Button asChild variant="secondary" className="h-10 px-4">
            <Link href="/login">Login</Link>
          </Button>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
          className="text-coffee-cream hover:bg-white/10 md:hidden"
        >
          <Menu className="size-5" />
        </Button>
      </nav>
      <div className={cn("border-t border-white/10 bg-coffee-espresso px-4 py-4 md:hidden", open ? "block" : "hidden")}>
        <div className="flex flex-col gap-3">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-2 text-coffee-cream/82">
              {link.label}
            </Link>
          ))}
          <Button asChild variant="secondary" className="mt-2">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
