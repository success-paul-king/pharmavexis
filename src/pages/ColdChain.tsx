
import ColdChainHero from "../components/platform/coldchain/ColdChainHero";
import ColdChainCapabilities from "../components/platform/coldchain/ColdChainCapabilities";
import ColdChainWorkflow from "../components/platform/coldchain/ColdChainWorkflow";

import CompactCTA from "../components/home/CompactCTA";

export default function ColdChain() {
  return (
    <main>
      <ColdChainHero />
      <ColdChainCapabilities />
      <ColdChainWorkflow />
      <CompactCTA />
    </main>
  );
}
