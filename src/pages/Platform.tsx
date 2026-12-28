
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
      <CompactCTA />
    </main>
  );
}
