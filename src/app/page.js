import HeroSection from "@/components/HeroSection";
import PricingPlan from "@/components/PricingPlan";
import StatsSection from "@/components/SatesSection";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <HeroSection></HeroSection>
    <StatsSection></StatsSection>
    <PricingPlan></PricingPlan>
   </div>
  );
}
