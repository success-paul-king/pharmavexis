import { useId, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Area, AreaChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Download, Thermometer } from "lucide-react"
import type { Study } from "../data/studies"
import AnimatedCounter from "./ui/AnimatedCounter"

const tabs = ["Batch timeline", "Temperature", "Reconciliation", "Investigation"]
const times = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00"]

export default function Operations({study:s}:{study:Study}) {
  const [tab, change] = useState(0)
  const [stage, select] = useState(0)
  const reduced = useReducedMotion()
  const gradient = useId().replace(/:/g,"")
  const received = s.units - s.short
  const peak = Math.max(...s.readings)
  const rows = [
    ["Supplier",s.supplier],["Batch",s.lot],["Shipment","SH-"+s.lot],
    ["Manifest",s.units],["Received",received],["Outstanding",s.short],
    ["Days to expiry",s.days],["Peak °C",peak]
  ]
  const csv = rows.map(row=>row.join(",")).join("\r\n")
  const phases = [
    ["Dispatch",s.supplier+" released "+s.units+" units against the manifest."],
    ["Transfer","The handover scan linked the shipment to a reading of "+s.readings[3]+" °C."],
    ["Receipt",received+" units counted. "+(s.short?s.short+" still need reconciliation.":"The manifest and physical count agree.")]
  ]
  return <div className="rounded-3xl border border-mint/20 bg-[#092019]/90 p-4 shadow-[0_12px_72px_#00a98210] sm:p-7">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-xl font-semibold">{s.product} · {s.lot}</h3>
      <a download={s.lot+".csv"} href={"data:text/csv;charset=utf-8,"+encodeURIComponent(csv)} className="inline-flex items-center gap-2 text-sm text-mint"><Download size={16}/> Reconciliation CSV</a>
    </div>
    <div className="my-6 grid grid-cols-2 gap-5 md:grid-cols-4">
      {([["Units received",received,""],["Count difference",s.short,""],["Peak temperature",peak," °C"],["Expiry window",s.days," days"]] as const).map(([name,value,suffix])=>
        <div key={name} className="border-l border-mint/25 pl-3">
          <p className="text-xs text-muted">{name}</p>
          <p className={'mt-1 text-xl font-semibold sm:text-2xl '+((suffix===" days"&&s.days<=30)||(suffix===" °C"&&peak>8)?'text-amber-200':'text-white')}>
            <AnimatedCounter value={value} suffix={suffix}/>
          </p>
        </div>)}
    </div>
    <div className="flex flex-wrap gap-1 border-b border-white/10 pb-4">
      {tabs.map((t,i)=><button key={t} aria-pressed={tab===i} onClick={()=>change(i)} className={'rounded-lg px-3 py-2 text-sm '+(tab===i?'bg-mint font-semibold text-midnight':'text-muted hover:bg-white/10')}>{t}</button>)}
    </div>
    <motion.div key={tab} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} className="min-h-52 pt-5">
      {tab===0 && <>
        <p className="mb-4 font-mono text-xs text-mint">SHIPMENT SH-{s.lot}</p>
        <div className="relative grid gap-2 sm:grid-cols-3">
          <div aria-hidden className="absolute inset-x-0 top-1/2 hidden h-px bg-white/15 sm:block">
            <motion.div className="h-px bg-mint shadow-[0_0_8px_#9cf5c4]" initial={{width:0}} animate={{width:stage*50+'%'}}/>
          </div>
          {s.route.map((place,i)=><button key={place} onClick={()=>select(i)} aria-pressed={stage===i}
            className={'relative rounded-xl border p-3 text-left sm:mx-2 '+(stage===i?'border-mint bg-[#164337]':'border-white/10 bg-midnight hover:border-mint/60')}>
            <span className="block text-xs text-muted">{times[i*3]} · {phases[i][0]}</span>{place}
          </button>)}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted" aria-live="polite">{phases[stage][1]}</p>
      </>}
      {tab===1 && <>
        <p className="mb-2 flex items-center gap-2 text-sm">
          <motion.span animate={reduced?undefined:{scale:[1,1.22,1]}} transition={{duration:1.1,repeat:2}}><Thermometer size={16} className={peak>8?'text-amber-200':'text-mint'}/></motion.span>
          {peak>8?'Alert at 11:00':'Below the alert threshold'} · Example limit 8 °C</p>
        <div className="h-44" aria-label="Temperature history">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={s.readings.map((reading,i)=>({time:times[i],reading}))} margin={{top:10,right:20,bottom:0,left:0}}>
              <defs><linearGradient id={gradient} x2="0" y2="1"><stop stopColor={s.color} stopOpacity={.48}/><stop offset="1" stopColor={s.color} stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="time" tick={{fill:"#A5B5AE",fontSize:11}} minTickGap={12}/>
              <YAxis width={32} domain={[0,10]} tick={{fill:"#A5B5AE",fontSize:11}}/>
              <ReferenceLine y={8} stroke="#fcd38b" strokeDasharray="5 4"/>
              <Tooltip contentStyle={{background:"#061311",border:"1px solid #37584f",borderRadius:12}}/>
              <Area dataKey="reading" name="Temperature" unit=" °C" type="monotone" stroke={s.color} strokeWidth={2} dot={{r:3}} fill={'url(#'+gradient+')'} isAnimationActive={!reduced} animationDuration={700}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="sr-only">{s.readings.map((r,i)=>times[i]+" "+r+" °C").join(", ")}</p>
      </>}
      {tab===2 && <table className="w-full text-sm">
        <caption className="mb-2 text-left font-semibold">Supplier and inventory report</caption>
        <tbody>{rows.map(([k,v])=><tr className="border-b border-white/10" key={k}><th className="py-2 text-left font-normal text-muted">{k}</th><td className="text-right">{v}</td></tr>)}</tbody>
      </table>}
      {tab===3 && <ol className="space-y-4 text-sm leading-6 text-muted">
        <li><b className="text-white">11:00 · Transfer log</b> — {peak>8?'Temperature flag opened.':'Sensor log attached to the shipment.'}</li>
        <li><b className="text-white">14:00 · Receipt</b> — {s.days<=30?'Expiry review due within the 30-day window.':'No expiry flag within 30 days.'} {phases[2][1]}</li>
        <li><b className="text-mint">14:15 · Review note</b> — {s.investigation}</li>
      </ol>}
    </motion.div>
  </div>
}
