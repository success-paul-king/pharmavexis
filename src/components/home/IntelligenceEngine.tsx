import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Boxes, CalendarDays, ClipboardCheck, Factory, ScanBarcode, ShieldCheck, Thermometer, Truck, Warehouse, Activity, type LucideIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

type Connection = [LucideIcon, string, LucideIcon, string, string, string]
const sources: Connection[] = [
  [ScanBarcode, "Batch scans", Factory, "Lot history", "BX-204", "Three sites received this lot. Open the history to trace each handoff."],
  [Thermometer, "Sensor logs", Activity, "Cold-chain alert", "9.1 °C", "A sensor crossed the 8 °C limit in transit. Review the shipment before closing the alert."],
  [Boxes, "Stock counts", CalendarDays, "Expiry risk", "18 days", "Compare remaining stock with local demand before this lot expires."],
  [Truck, "Delivery notes", Warehouse, "Stock variance", "8 cartons", "The branch received 632 of 640 cartons. Check the second vehicle’s receipt."],
  [ClipboardCheck, "Supplier data", ShieldCheck, "Verification", "1 mismatch", "The scanned lot differs from the supplier manifest. Compare the two records."]
]
const routes=["batch-traceability","cold-chain","expiry-intelligence","shipment-intelligence","product-verification"]

export default function IntelligenceEngine(){
  const [index,setIndex]=useState(1)
  const reduce=useReducedMotion()
  const [, , ,output,value,detail]=sources[index]
  return <div className="flow-panel" role="group" aria-label="Choose a data source to see a sample insight">
    <div className="flow-heading"><span>Data sources</span><span>Intelligence</span></div>
    <div className="flow-map">
      <svg aria-hidden="true" className="flow-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {sources.map(([,name],i)=>{
          const h=10+i*20
          const path='M35 '+h+' C44 '+h+' 38 50 50 50 S56 '+h+' 65 '+h
          return <g key={name}>
            <path d={path} stroke={i===index?'#60f596':'#b3ffdc55'} strokeWidth=".38" fill="none"/>
            {!reduce && <motion.path d={path} fill="none" stroke={i===index?'#dcffad':'#6befad'} strokeWidth=".7"
              strokeDasharray="2 112" animate={{strokeDashoffset:[2,-112]}} transition={{duration:4.6,delay:i*.36,ease:"linear",repeat:Infinity}}/>}
          </g>
        })}
      </svg>
      <div className="flow-mark"><img alt="Pharmavexis" src="./favicon.svg"/></div>
      {sources.map(([Input,name,Output,result],i)=>
        <button key={name} onClick={()=>setIndex(i)} aria-pressed={index===i} className="flow-row">
          <span><Input/>{name}</span><span><Output/>{result}</span>
        </button>)}
    </div>
    <div className="flow-report">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3 font-mono text-[10px] tracking-widest text-muted">
        <span>SAMPLE DATA · SELECT A ROW</span><span className="flex gap-1.5" aria-hidden>{sources.map((s,i)=><i className={'size-1.5 rounded-full '+(index===i?'bg-mint':'bg-white/20')} key={s[1]}/>)}</span>
      </div>
      <div aria-live="polite">
        <motion.div key={value} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} className="grid grid-cols-[auto_1fr] items-center gap-4 p-4 sm:gap-6 sm:p-5">
          <div><div className="text-xs text-muted">{output}</div><strong className="mt-1 block font-mono text-lg text-[#ffca5b] sm:text-2xl">{value}</strong></div>
          <div className="border-l border-white/15 pl-4 text-xs leading-relaxed text-[#d7e6dc] sm:text-sm">{detail}
            <Link to={'/platform/'+routes[index]} className="mt-1 flex items-center gap-1 text-xs font-semibold text-mint">Explore module <ArrowUpRight size={14}/></Link>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
}
