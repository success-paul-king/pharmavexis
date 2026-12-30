import { ArrowRight, CirclePlay, Pill } from "lucide-react"
import { Link } from "react-router-dom"
import IntelligenceEngine from "./IntelligenceEngine"
import Headline from "./Headline"

export default function Hero(){
  return <section className="pv-hero">
    <img src="./images/industries/manufacturers.jpg" alt="" fetchPriority="high" className="pv-backdrop"/>
    <div className="pv-width pv-split">
      <div className="min-w-0">
        <div className="pv-tag"><Pill size={14}/> Pharmaceutical intelligence</div>
        <h1>Every medicine.<br/><em>Every handoff.</em><br/>In view<span>.</span></h1>
        <p className="pv-lead">Connect batch records, inventory and cold-chain data. Use AI to forecast demand and see which past orders shaped the estimate.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link className="pv-button" to="/request-demo">Request a demo <ArrowRight size={17}/></Link>
          <Link className="pv-button secondary" to="/demo"><CirclePlay size={17}/> Try the demo</Link>
        </div>
        <Link className="mt-5 inline-block text-sm font-semibold text-mint" to="/ai">Try AI demand forecasting →</Link>
        <Headline/>
      </div>
      <IntelligenceEngine/>
    </div>
  </section>
}
