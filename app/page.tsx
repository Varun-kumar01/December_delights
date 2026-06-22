import { Hero } from "@/components/sections/hero";
import {
  AboutBrand,
  CallToAction,
  FranchiseBenefits,
  FranchiseProcess,
  InvestmentOpportunity,
  Testimonials,
} from "@/components/sections/marketing-sections";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <Hero />
      <AboutBrand />
      <FranchiseBenefits />
      <InvestmentOpportunity />
      <FranchiseProcess />
      <Testimonials />
      <CallToAction />
      <Footer />
    </main>
  );
}
