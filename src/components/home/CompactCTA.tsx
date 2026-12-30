import {ArrowRight} from "lucide-react"
import { Link } from "react-router-dom"

export default function CompactCTA(){
  return <section id="get-started" className="pv-finale">
    <div className="pv-width pv-section flex flex-wrap items-center justify-between gap-6">
      <div><span className="pv-tag">Talk to Pharmavexis</span>
        <h2 className="pv-title">Bring a supply chain problem.<br/><em>See how we’d trace it.</em></h2>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/request-demo" className="pv-button">Request a demo <ArrowRight size={16}/></Link>
        <Link to="/contact" className="pv-button secondary">Contact us</Link>
      </div>
    </div>
  </section>
}
