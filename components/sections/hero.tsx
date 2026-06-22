"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Coffee, Store } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-coffee-espresso text-coffee-cream">
      <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,48,34,.96),rgba(27,60,51,.72)_48%,rgba(27,60,51,.25))]" />
      <div className="container relative flex min-h-[92vh] items-center pb-20 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 border border-coffee-latte/30 bg-white/8 px-3 py-1.5 text-sm text-coffee-latte backdrop-blur">
            <Coffee className="size-4" />
            N O T  J U S T  A  C A F E
          </div>
          <h1 className="sr-only">December Delights</h1>
          <Image
            src="/logo-hero.png"
            alt="December Delights"
            width={2432}
            height={1532}
            priority
            className="mt-2 w-[min(46rem,92vw)] drop-shadow-[0_3px_0_rgba(0,0,0,.28)]"
          />
          <p className="mt-6 max-w-2xl text-lg leading-8 text-coffee-cream/76 md:text-xl">
            Bring the unmistakable vibe, authentic flavours, and premium cafe culture of December Delights to your own city. EST. 2024.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-5">
              <Link href="/franchise/apply">
                Own a Franchise
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-white/20 bg-white/8 px-5 text-coffee-cream hover:bg-white/14 hover:text-coffee-cream">
              <Link href="/franchise">
                <Store className="mr-2 size-4" />
                Brew Your Legacy
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
