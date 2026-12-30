import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { plans } from "../data/pricing"

const field="mt-2 block w-full rounded-lg border border-white/20 bg-midnight p-3 text-base"
export default function Signup(){
  const [query]=useSearchParams()
  const [profile,setProfile]=useState<{company:string,plan:string}|null>(null)
  const selected=plans.find(p=>p.id===query.get('plan'))??plans[0]
  return <main className="pv-width pv-section grid items-center gap-10 lg:grid-cols-2">
    <div>
      <span className="pv-tag">Pharmavexis for business</span>
      <h1 className="pv-title">Sign up for <em>Pharmavexis.</em></h1>
      <p className="my-5 max-w-md leading-7 text-muted">Choose a plan for your organisation and explore inventory forecasts, batch records and shipment monitoring.</p>
      <Link to="/pricing" className="text-mint">Compare plans →</Link>
    </div>
    {profile?<div className="rounded-2xl border border-mint/20 bg-emerald-dark p-8" role="status">
      <p className="text-sm text-mint">{profile.plan}</p><h2 className="my-5 text-3xl font-semibold">{profile.company}</h2>
      <div className="grid gap-4"><Link className="pv-button" to="/ai">Forecast inventory demand</Link><Link className="pv-button secondary" to="/demo">Track a shipment</Link>
      <Link to={'/request-demo?plan='+profile.plan.toLowerCase()}>Request team access →</Link>
      <button onClick={()=>setProfile(null)} className="text-left text-mint">Start over</button></div>
    </div>:<form className="grid min-w-0 gap-5 rounded-2xl border border-mint/20 bg-emerald-dark p-6 text-sm sm:p-8" onSubmit={e=>{
      e.preventDefault()
      const data=new FormData(e.currentTarget)
      setProfile({company:String(data.get("company")).trim(),plan:String(data.get("plan"))})
    }}>
      <label>Full name<input required autoComplete="name" pattern=".*\S.*" className={field}/></label>
      <label>Work email<input required type="email" autoComplete="email" className={field}/></label>
      <label>Organisation<input required name="company" pattern=".*\S.*" maxLength={90} autoComplete="organization" className={field}/></label>
      <label>Industry<select required defaultValue="" className={field}><option disabled value="">Choose an industry</option>{['Manufacturing','Distribution','Wholesale','Hospital network','Pharmacy','Cold-chain logistics','Other'].map(i=><option key={i}>{i}</option>)}</select></label>
      <label>Plan<select name="plan" className={field} defaultValue={selected.name}>{plans.map(p=><option key={p.id}>{p.name}</option>)}</select></label>
      <button className="pv-button">Continue <ArrowRight size={17}/></button>
      <small className="text-xs leading-5 text-muted">Your selections stay on this page. No account is created or information sent.</small>
    </form>}
  </main>
}
