import {Highlights} from "./Work"

import Hero from "../components/home/Hero";
import CapabilitiesStrip from "../components/home/CapabilitiesStrip";
import DashboardShowcase from "../components/home/DashboardShowcase";
import CompactModules from "../components/home/CompactModules";
import CompactIndustries from "../components/home/CompactIndustries";
import CompactCTA from "../components/home/CompactCTA";

export default function Home() {
  return (
    <main className="pv-home">
      <Hero />
      <CapabilitiesStrip />
      <DashboardShowcase />
      <CompactModules />
      <CompactIndustries />
      <Highlights />
      <CompactCTA />
    </main>
  );
}
