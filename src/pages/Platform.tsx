import { Link } from "react-router-dom"

import PlatformHero from "../components/platform/PlatformHero";
import PlatformBenefits from "../components/platform/PlatformBenefits";

import IntelligenceModules from "../components/home/IntelligenceModules";
import HowItWorks from "../components/home/HowItWorks";
import CompactCTA from "../components/home/CompactCTA";

export default function Platform() {
  return (
    <main>
      <PlatformHero />
      <PlatformBenefits />
      <IntelligenceModules />
      <HowItWorks />
      <div className="bg-midnight px-5 py-5 text-center"><Link className="font-semibold text-mint hover:underline" to="/company/our-work">Explore implementation case studies →</Link></div>
      <CompactCTA />
    </main>
  );
}
