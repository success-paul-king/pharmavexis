import {studies} from "../data/studies"
import {motion,MotionConfig} from "motion/react"
import {useLocation,Link} from 'react-router-dom'
import {useState} from 'react'
import {ArrowUpRight, ArrowRight, BookOpen, Files, Users, Mail} from 'lucide-react'
import {navigation} from '../data/navigation'

const stories:Record<string,string[]>={
'batch-traceability':['Follow a batch from receipt to its last recorded destination.','Lot BX-204 · 960 units','Received|Central warehouse logged 960 units against purchase order 583.','Dispatched|Two transfers moved 400 units each to North and West.','Reconciled|Both sites confirmed receipt. The remaining 160 units match the warehouse count.'],
'expiry-intelligence':['See which locations need an inventory review first.','Inventory · 3 sites','North · 18 days|240 units remain. At six units per day, demand would cover just 108 before expiry.','Central · 45 days|The 90 units on hand represent 30 days of recent demand.','West · 72 days|The last count is incomplete. Confirm stock before forecasting surplus.'],
'recall-management':['Track acknowledgements across every affected location.','Case RC-18 · Lot BX-204','Scope|Three sites have matching receipt records. The case owner opens a shared review.','Responses|North and Central acknowledged the notice. West still has an open task.','Review|The case stays open until the owner reconciles quantities and documents outstanding exceptions.'],
'shipment-intelligence':['Find missing handoffs before they become delivery disputes.','Shipment SH-901 · Central to West','08:15 · Departed|The dispatcher linked 12 cartons to the carrier manifest.','11:30 · Delayed|The hub recorded a 45-minute delay. The revised arrival time is 14:15.','14:12 · Delivered|West confirmed 12 cartons. The trip record includes the delay and receipt time.'],
'product-verification':['Compare scanned details with the records your team holds.','Scan PV-64 · Record comparison','Product code|The scanned identifier matches the catalogue entry.','Batch number|The label reads BX-204 while the manifest lists BX-240.','Review queue|The discrepancy goes to a reviewer. A record match alone cannot establish authenticity.'],
'predictive-intelligence':['Understand the evidence behind a risk estimate.','Route 07 · Arrival forecast','History|Four of the last ten deliveries arrived after the booked window.','Estimate|Current transit time suggests a 25-minute delay if the route follows its recent pattern.','Human review|A dispatcher checks the carrier update and records whether the estimate was useful.'],
compliance:['Keep the evidence behind each quality review together.','Review QA-17 · Warehouse records','Collect|The site lead attached the receiving log and the inspection checklist.','Resolve|One signature was missing. The reviewer returned the checklist to its owner.','Record|The revised document retains its original version, review date and sign-off history.'],
'medicine-integrity':['Connect a product record with its handling history.','Receiving review','Identify|Match the delivery to a product and batch.','Inspect|Read transport events alongside receiving notes.','Document|Assign discrepancies to the quality team and retain its decision.'],
'loss-prevention':['Find surplus stock while teams still have time to plan.','Weekly stock review','Count|Compare on-hand quantities across sites.','Estimate|Use recent demand to identify stock likely to remain near expiry.','Measure|Compare projected surplus with recorded write-offs each month.'],
'supply-chain':['Give dispatch and receiving teams the same timeline.','Distribution review','Dispatch|Link each manifest to a carrier and destination.','Transit|Compare recorded handoffs with expected arrivals.','Receipt|Investigate missing confirmations and quantity differences.'],
'quality-management':['Make every open exception easy to follow.','Quality review','Assign|Give each issue an owner and a due date.','Investigate|Attach the original record and related events.','Close|Record the outcome and schedule follow-up checks.'],
manufacturers:['Keep the production lot visible after dispatch.','Manufacturing','Release records|Connect each lot to its supporting documents.','Distribution|Identify destinations and quantities by batch.','Follow-up|Track distributor acknowledgements in one place.'],
distributors:['See where stock changes hands across the network.','Distribution','Inbound|Match incoming cartons with the order.','Storage|Review location history and environmental records.','Outbound|Connect consignments to delivery confirmations.'],
pharmacies:['Compare stock across branches in one review.','Pharmacy operations','Branch counts|Find gaps between system and shelf counts.','Expiry outlook|Rank lots by remaining time and local demand.','Network view|Compare excess inventory with demand at other branches.'],
healthcare:['Trace internal transfers from central stores to wards.','Hospital operations','Central stores|Capture lot details at receipt.','Ward transfers|Link quantities to receiving departments.','Reconciliation|Find unconfirmed transfers and assign follow-up.'],
}
const info:Record<string,string[]>={
about:['About Pharmavexis','A shipment can cross several organisations before it reaches a pharmacy. Each handoff creates a record, often in a different system.','Pharmavexis brings those records together so operations and quality teams can follow a batch, investigate gaps and explain their decisions.'],
careers:['Careers','Our work spans data engineering, product design and pharmaceutical operations.','For a general enquiry, describe a problem you have worked on and the role that interests you. Please leave confidential records out of your examples.'],
documentation:['Explore the demo','On the homepage, scroll to the dashboard and switch between its five views. Hover over chart points to inspect sample values.','Open Platform and choose Cold-chain Intelligence to compare facilities. Select the workflow steps to explore how a review progresses.','In Company, open Our Work and choose an implementation. Select a handover, inspect its temperature history or download the reconciliation CSV.'],
insights:['When a delivery total hides a gap','A warehouse sends 800 units. The receiving report also shows 800. Does that settle the transfer? Only if the records describe the same stock.','Suppose the shipment contained 400 units from each of two lots. The receiver records 500 from one and 300 from the other. The total balances, yet a later lot search could miss 100 units.','Compare quantities by lot and destination before closing a transfer. Preserve the initial count alongside corrections so the next reviewer can follow the change.'],
privacy:['Website privacy','The interactive examples use sample records. Enquiry drafts are created in your browser. The site does not submit them to a server.','If you choose to send a draft, your email provider processes the message. Avoid personal health information and confidential records.','The website requests fonts from Google Fonts when online. Your browser shares connection details such as your IP address with that service.'],
cookies:['Cookies and storage','This website does not set advertising or analytics cookies. Dashboard selections are held in memory and reset on reload.','Your browser may cache site files and fonts. Downloaded enquiry drafts remain on your device until you delete them.'],
terms:['Website terms','This website illustrates proposed pharmaceutical software workflows. Sample records, forecasts and charts are for demonstration only.','Do not rely on the examples for patient care, product release or compliance decisions. Confirm plan features, pricing and deployment requirements in a written agreement.']
}
const photos:Record<string,string>={manufacturers:'manufacturers',distributors:'distributors',pharmacies:'pharmacies',healthcare:'hospitals'}
const solutions:Record<string,string>={'medicine-integrity':'cold-chain','loss-prevention':'medicine-waste','supply-chain':'supply-chain','quality-management':'traceability'}
const signals:Record<string,string[]>={
 'batch-traceability':['960 units','800 moved','160 left'],
 'expiry-intelligence':['18 days','45 days','72 days'],
 'recall-management':['3 sites','2 replies','1 pending'],
 'shipment-intelligence':['08:15','11:30','14:12'],
 'product-verification':['Matched','BX-240','Review'],
 'predictive-intelligence':['4 of 10','+25 min','Verify'],
 compliance:['2 records','1 missing','Signed']
}
const intros:Record<string,[string,string]>={
 Solutions:["Start with the decision.","Find the records behind it."],
 Industries:["One supply chain.","Different responsibilities."],
 Resources:["Understand the data.","Explore the platform."],
 Company:["Meet the people","behind Pharmavexis."]
}
const wrap='mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:py-16'
const heading='text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl'
const label='mb-5 block text-xs font-bold uppercase tracking-[.18em] text-mint'
const action='inline-flex items-center gap-3 rounded-xl bg-mint px-5 py-3.5 text-sm font-semibold text-midnight hover:bg-white'
const enter={initial:{opacity:0,y:14},animate:{opacity:1,y:0}}
function Photo({slug}:{slug:string}){
 return <motion.img initial={{scale:1.07}} animate={{scale:1}} transition={{duration:1}} className="absolute inset-0 h-full w-full object-cover" alt="" src={photos[slug]?'./images/industries/'+photos[slug]+'.jpg':'./images/challenges/'+solutions[slug]+'.jpg'}/>
}
function ModuleGraphic({slug,i}:{slug:string,i:number}){
 const value=signals[slug][i]
 const ring=['expiry-intelligence','recall-management','compliance'].includes(slug)
 const bars=slug==='predictive-intelligence'
 const fractions:Record<string,number[]>={'expiry-intelligence':[.2,.5,.8],'recall-management':[1,.667,.333],compliance:[.5,.75,1]}
 return <div className="relative grid min-h-60 place-items-center overflow-hidden rounded-3xl border border-mint/15 bg-emerald-dark" style={{backgroundImage:'radial-gradient(#99eed51c 1px,transparent 1px)',backgroundSize:'15px 15px'}}>
 <svg viewBox="0 0 420 260" className="w-full max-w-md" aria-hidden="true">
 {ring?<g transform="rotate(-90 210 130)"><circle cx="210" cy="130" r="96" stroke="#254640" strokeWidth="10" fill="none"/><motion.circle cx="210" cy="130" r="96" fill="none" stroke="#a3f7bf" strokeWidth="10" strokeLinecap="round" initial={{pathLength:0}} animate={{pathLength:fractions[slug][i]}} transition={{duration:.65}}/></g>
 :bars?<g>{[35,52,28,60,75,44,67,50,74,88].map((h,j)=><motion.rect key={j} x={47+j*33} width="21" rx="5" fill={j>5?'#a3f7bf':'#37796d'} initial={{height:0,y:226}} animate={{height:h+i*6,y:226-h-i*6}} transition={{delay:j*.04}}/>)}</g>
 :slug==='product-verification'?<g>{Array.from({length:45},(_,j)=><rect key={j} x={55+j*7} y="43" width={1+j*j%5} height="94" fill="#c3f7df"/>)}<motion.path key={i} d="M42 42H378" stroke="#fbbf24" strokeWidth="4" initial={{y:0}} animate={{y:100}} transition={{duration:.8}}/></g>
 :<g><path d="M55 175Q130 60 210 175T365 175" stroke="#46716b" strokeWidth="3" fill="none"/><motion.path d="M55 175Q130 60 210 175T365 175" stroke="#a3f7bf" strokeWidth="4" fill="none" initial={{pathLength:0}} animate={{pathLength:i/2}} transition={{duration:.6}}/>{[55,210,365].map((x,j)=><circle key={x} cx={x} cy="175" r="10" fill={j<=i?'#a3f7bf':'#46716b'}/>)}</g>}
 <motion.text key={value} initial={{opacity:0}} animate={{opacity:1}} x="210" y={ring?142:slug==='product-verification'?210:83} textAnchor="middle" fill="white" fontWeight="600" fontSize="32">{value}</motion.text></svg></div>
}
export default function Directory(){
 return <MotionConfig reducedMotion="user"><Content/></MotionConfig>
}
function Content(){
 const {pathname}=useLocation()
 const key=pathname.split('/').pop()!
 const group=navigation.find(g=>g.href===pathname)
 const item=navigation.flatMap(g=>g.items??[]).find(i=>i.href===pathname)
 const story=item && Object.hasOwn(stories,key)?stories[key]:undefined
 const article=pathname==='/'+key || pathname==='/company/careers' || item ? Object.hasOwn(info,key)?info[key]:undefined:undefined
 const [active,set]=useState(0)
 const examples:Record<string,string>={
  manufacturers:"velquora",distributors:"arclume",pharmacies:"mintrellis",healthcare:"orivane",
  "medicine-integrity":"frostweir","supply-chain":"arclume","loss-prevention":"mintrellis","quality-management":"paxgrove"
 }
 const study=studies.find(s=>s.slug===examples[key]||s.capabilities.includes(key))
 const demo=<div className="flex flex-wrap items-center gap-5"><Link className={action} to="/demo">Try the demo <ArrowRight size={17}/></Link>
 {key==="predictive-intelligence"&&<Link className="text-mint" to="/ai">Run an AI forecast →</Link>}
 {study&&<Link to={"/company/our-work/"+study.slug} className="text-sm font-semibold text-mint hover:underline">View {study.name} case study →</Link>}
 </div>
 if(group){
 const gallery=group.href==='/industries'
 const icons=group.href==="/company"?[BookOpen,Users,Files,Mail]:[BookOpen,Files,Users,Mail]
 return <main className={wrap}><span className="pv-tag">{group.label}</span><h1 className="pv-title">{intros[group.label]?.[0]} <em className="block">{intros[group.label]?.[1]}</em></h1>
 <div className={'mt-9 grid gap-4 sm:grid-cols-2 '+(gallery?'lg:grid-cols-4':'')}>
 {group.items?.map((entry,i)=>{
 const slug=entry.href.split('/').pop()!
 const Icon=icons[i]
 return <motion.div key={slug} {...enter} transition={{delay:i*.08}}>
 <Link className={'group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-6 hover:border-mint '+(gallery?'min-h-80':group.href==='/solutions'?'min-h-60 bg-emerald-dark':'min-h-44 bg-white/5')} to={entry.href}>
 {(gallery||solutions[slug])&&<><Photo slug={slug}/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/25"/></>}
 <div className="relative flex justify-between text-mint">{gallery||solutions[slug]?<span className="font-mono">0{i+1}</span>:<Icon/>}<ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></div>
 <div className="relative mt-6"><h2 className="text-2xl font-semibold">{entry.title}</h2><p className="mt-2 text-sm text-white/75">{entry.description}</p></div></Link></motion.div>})}</div></main>
 }
 if(story&&item){
 const steps=story.slice(2).map(s=>s.split('|'))
 if(photos[key])return <main>
 <div className="relative overflow-hidden"><Photo slug={key}/><div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-midnight/20"/>
 <div className={wrap+' relative'}><Link className={label} to="/industries">← Industries</Link><h1 className={heading+' max-w-3xl'}>{item.title}</h1><p className="my-6 max-w-lg text-xl">{story[0]}</p>{demo}</div></div>
 <section className="bg-emerald-dark text-white"><div className={wrap}><h2 className="mb-7 text-3xl font-semibold">{story[1]}</h2>
 <div className="grid gap-7 md:grid-cols-3">{steps.map(([title,body],i)=><motion.div {...enter} transition={{delay:i*.15}} key={title} className="border-t border-mint/20 pt-5"><span className="font-mono text-mint">0{i+1}</span><h3 className="my-2 text-xl font-semibold">{title}</h3><p className="text-muted">{body}</p></motion.div>)}</div></div></section></main>
 if(solutions[key])return <main className={wrap}>
 <header className="text-center"><Link to="/solutions" className={label}>← Solutions</Link><h1 className={heading}>{item.title}</h1><p className="mt-4 text-lg text-muted">{story[0]}</p></header>
 <section className="mt-9 grid overflow-hidden rounded-3xl bg-emerald-dark md:grid-cols-2">
 <div className="relative min-h-48 overflow-hidden"><Photo slug={key}/><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"/><h2 className="absolute bottom-7 left-7 text-3xl">{story[1]}</h2></div>
 <div className="p-7 sm:p-10">{steps.map(([title,body],i)=><motion.div {...enter} transition={{delay:i*.14}} className="mb-6 flex gap-5" key={title}><span className="font-mono text-mint">0{i+1}</span><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-1 text-muted">{body}</p></div></motion.div>)}{demo}</div></section></main>
 return <main className={wrap}><Link to="/platform" className={label}>← Platform</Link>
 <h1 className={heading}>{item.title}</h1><p className="mt-4 text-lg text-muted">{story[0]}</p>
 <section className="mt-9 grid items-center gap-8 lg:grid-cols-2 lg:gap-14"><ModuleGraphic slug={key} i={active}/>
 <div><div className="text-xs font-semibold uppercase tracking-widest text-mint">Sample data · {story[1]}</div>
 <div className="my-5 flex gap-2">{steps.map(([name],i)=><button key={name} aria-label={name} aria-pressed={i===active} onClick={()=>set(i)} className={'flex-1 rounded-lg py-3 font-mono '+(active===i?'bg-mint text-midnight':'bg-white/10 hover:bg-white/20')}>0{i+1}</button>)}</div>
 <div aria-live="polite"><motion.div key={active} {...enter} className="min-h-32"><h2 className="text-3xl font-semibold">{steps[active][0]}</h2><p className="mt-3 leading-7 text-muted">{steps[active][1]}</p></motion.div></div>
 {active<2?<button className={action} onClick={()=>set(active+1)}>Next · {steps[active+1][0]} <ArrowRight size={16}/></button>:demo}</div></section></main>
 }
 if(article){
 const legal=['terms','privacy','cookies'].includes(key)
 return <main className={legal||key==='insights'?'bg-surface text-midnight':''}><article className="mx-auto max-w-3xl px-6 py-16">
 <Link to={legal?'/':pathname.startsWith('/resources')?'/resources':'/company'} className="text-sm font-semibold">← {legal?'Home':pathname.startsWith('/resources')?'Resources':'Company'}</Link>
 <h1 className={heading+' my-8'}>{article[0]}</h1>
 {article.slice(1).map((p,i)=><motion.p key={p} {...enter} transition={{delay:i*.09}} className={'mb-6 leading-8 '+(!i&&!legal?'text-xl font-medium':'text-lg opacity-80')}>{p}</motion.p>)}
 {legal?<div className="flex gap-6 border-t border-black/20 pt-6">{['privacy','terms','cookies'].filter(k=>k!==key).map(k=><Link className="capitalize underline" key={k} to={'/'+k}>{k}</Link>)}</div>:key==='careers'?<Link className={action} to="/contact">Contact us</Link>:demo}</article></main>
 }
 return <main className={wrap}><h1 className={heading}>Page not found</h1><Link className={label+' mt-8'} to="/">Return home</Link></main>
}
