import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { BrainCircuit, ArrowRight } from "lucide-react"

// Units issued per week. The forecast uses only the series in the editor.
const initial = "72, 86, 92, 75, 88, 96, 76, 90, 98, 80, 91, 100"

function forecast(series:number[]) {
  const a=series.at(-2)!, b=series.at(-1)!
  const matches=series.slice(0,-2).map((x,i)=>({
    week:i+1, x, y:series[i+1], next:series[i+2],
    distance:Math.hypot(x-a,series[i+1]-b)
  })).sort((x,y)=>x.distance-y.distance).slice(0,3)
  return {matches,units:Math.round(matches.reduce((sum,m)=>sum+m.next,0)/matches.length)}
}

export default function Intelligence(){
  const [history,edit]=useState(initial)
  const [stock,setStock]=useState("64")
  const values=history.split(",").map(n=>n.trim())
  const valid=values.length>=6 && values.length<=26 && values.every(v=>/^\d{1,6}$/.test(v))
  const series=values.map(Number)
  const result=valid?forecast(series):null
  const gap=result&&/^\d{1,7}$/.test(stock)?Number(stock)-result.units:null
  return <main className="pv-width pv-section">
    <span className="pv-tag"><BrainCircuit size={16}/> Pharmavexis AI</span>
    <h1 className="pv-title">Forecast demand. <em>See the evidence.</em></h1>
    <p className="mt-5 max-w-3xl leading-7 text-muted">Estimate next week’s demand for one product at one location. The machine learning model finds the three earlier two-week periods most like the latest pair, then averages what happened the following week.</p>
    <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
      <section className="rounded-2xl border border-mint/20 bg-emerald-dark p-6">
        <h2 className="text-2xl font-semibold">Inventory inputs</h2>
        <label className="mt-6 block text-sm">Weekly units issued, oldest first
          <textarea className="mt-2 block w-full rounded-lg border border-white/20 bg-midnight p-4 font-mono leading-7" rows={3} maxLength={220} value={history} onChange={e=>edit(e.target.value)}/>
        </label>
        <p className="mt-2 text-xs leading-5 text-muted">Enter 6–26 weekly totals separated by commas. Calculations stay in this browser.</p>
        <label className="mt-5 block text-sm">Units available
          <input type="number" min={0} max={9999999} value={stock} onChange={e=>setStock(e.target.value)} className="mt-2 block w-full rounded-lg border border-white/20 bg-midnight p-3"/>
        </label>
        <button onClick={()=>{edit(initial);setStock('64')}} className="mt-5 text-sm text-mint">Reset inputs</button>
      </section>
      <section className="min-w-0 rounded-2xl border border-mint/20 bg-midnight p-6">
        {!result?<p role="alert">Use 6 to 26 whole numbers from 0 to 999999.</p>:<>
          <div aria-live="polite">
            <h2 className="text-sm text-muted">Next week’s forecast</h2>
            <p className="my-2 text-4xl font-semibold text-mint">{result.units} units</p>
            <p className="text-sm">{gap===null?'Enter a valid stock count.':gap<0?Math.abs(gap)+' units below forecast. Review planned deliveries.':gap+' units remaining if demand matches the forecast.'}</p>
          </div>
          <div className="mt-6 flex h-28 items-end gap-1 border-b border-white/20" aria-label="Weekly demand and forecast">
            {[...series,result.units].map((v,i)=><motion.div key={i} title={'Week '+(i+1)+': '+v} animate={{height:Math.max(2,100*v/Math.max(1,...series))+'%'}} className={'flex-1 rounded-t-sm '+(i===series.length?'bg-amber-300':'bg-mint/65')}/>)}
          </div>
          <p className="mt-2 text-xs text-muted">Green · recorded demand <span className="ml-3 text-amber-200">Gold · forecast</span></p>
          <h3 className="mt-6 font-semibold">Closest matches to {series.slice(-2).join(' → ')}</h3>
          {result.matches.map(m=><div key={m.week} className="mt-2 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-2 text-sm"><span>Weeks {m.week}–{m.week+1}</span><span className="text-muted">{m.x} → {m.y}</span><span>Next week · {m.next}</span></div>)}
        </>}
      </section>
    </div>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
      <p className="max-w-2xl text-sm leading-6 text-muted">This k-nearest neighbours model uses past quantities alone. Check seasonality, stockouts and incoming orders before making purchasing decisions.</p>
      <Link to="/signup" className="pv-button">Sign up <ArrowRight size={16}/></Link>
    </div>
  </main>
}
