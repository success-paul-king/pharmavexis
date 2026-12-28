import {useState} from 'react'
import {Link} from 'react-router-dom'
import {motion,MotionConfig} from 'motion/react'
import {ArrowRight,ChevronLeft,RotateCcw,Truck,Warehouse,Hospital,Thermometer,Check,AlertTriangle} from 'lucide-react'

const stages=[
 ['08:00','Dispatch confirmed','Central warehouse scanned 12 cartons. The sensor recorded 4.2 °C at departure.','4.2','View transit'],
 ['10:30','Temperature alert','The sensor reached 9.1 °C, above the sample limit of 8 °C. Flag the shipment for review at arrival.','9.1','Flag for review'],
 ['12:00','Review requested','West Hospital received all 12 cartons. The reading returned to range, but the earlier alert stays attached to the batch for the quality team.','5.3','Replay demo']
]
const stops=[Warehouse,Truck,Hospital]
const readings=[121,132,137,150,134,115,89,65,27,58,109,123]
const points=[4,9,12].map(n=>readings.slice(0,n))
export default function Demo(){
 const [step,go]=useState(0)
 const [time,title,detail,temp,next]=stages[step]
 const line=points[step].map((y,i)=>[32+i*49.45,y]).join(' ')
 const x=32+49.45*(points[step].length-1)
 const y=points[step].at(-1)!
 return <MotionConfig reducedMotion="user"><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
 <div className="flex flex-wrap items-end justify-between gap-5">
 <div><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-mint">Interactive demo · Sample data</p>
 <h1 className="text-4xl font-semibold sm:text-6xl">Follow a shipment.</h1></div>
 <Link to="/request-demo" className="flex items-center gap-2 text-sm text-mint">Request a guided demo <ArrowRight size={16}/></Link></div>
 <div className="mt-8 grid overflow-hidden rounded-[28px] border border-mint/20 bg-[#0b221f] lg:grid-cols-[1.65fr_1fr]">
 <section className="min-w-0 p-5 sm:p-9" style={{background:'radial-gradient(ellipse at top,#174038,transparent 75%)'}}>
 <div className="flex flex-wrap justify-between gap-2 font-mono text-sm"><span>SH-901 / BX-204</span><span className="text-mint">{time} · 12 cartons</span></div>
 <div className="relative my-9 flex justify-between">
 <div className="absolute inset-x-[16.66%] top-6 h-px bg-white/20"><motion.div animate={{width:step*50+'%'}} transition={{duration:.65}} className="h-0.5 bg-mint shadow-[0_0_12px_#A3F7BF]"/></div>
 {stops.map((Icon,i)=><div key={i} className="relative flex w-1/3 flex-col items-center gap-3 text-center text-xs sm:text-sm">
 <motion.span animate={{backgroundColor:i<=step?'#a3f7bf':'#15312e',color:i<=step?'#061311':'#adc6c1',scale:i===step?1.1:1}} transition={{delay:i===step?.3:0}} className="grid size-12 place-items-center rounded-full border border-mint/30"><Icon size={22}/></motion.span>
 {['Central depot','In transit','West Hospital'][i]}</div>)}</div>
 <div className="rounded-2xl border border-white/10 bg-midnight/70 p-4">
 <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 text-sm text-muted"><Thermometer size={17}/>Sensor history</span><strong className={step===1?'text-amber-300':'text-mint'}>{temp} °C</strong></div>
 <svg viewBox="0 0 618 210" className="mt-3 w-full" role="img" aria-label={step?'Temperature crossed 8 degrees at 10:30':'Temperature below 8 degrees'}>
 <defs><linearGradient id="fillTrend" x2="0" y2="1"><stop stopColor="#70ffc7" stopOpacity=".32"/><stop offset="1" stopColor="#70ffc7" stopOpacity="0"/></linearGradient></defs>
 {[55,105,155].map(v=><path key={v} d={'M32 '+v+'H580'} stroke={v===55?'#fbc272':'#24423f'} strokeDasharray={v===55?'6 7':'0'}/>)}
 <g fill="#b7ccc5" fontSize="17"><text x="0" y="60">8°</text><text x="0" y="110">6°</text><text x="0" y="160">4°</text><text x="32" y="201">06:30</text><text x="304" y="201">09:30</text><text x="530" y="201">12:00</text></g>
 <motion.g key={step} initial={{opacity:0}} animate={{opacity:1}}>
 <motion.polygon points={'32,177 '+line+' '+x+',177'} fill="url(#fillTrend)" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}}/>
 <motion.polyline points={line} stroke="#94f9ca" fill="none" strokeWidth="4" strokeLinejoin="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:.65}}/>
 {step>0&&<circle cx="427.6" cy="27" r="8" fill="#fbc272"/>}
 <motion.circle cx={x} cy={y} r="7" fill={step===1?'#fbc272':'#a3f7bf'} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}}/></motion.g></svg>
 </div></section>
 <section className="flex flex-col bg-[#eef6ef] p-7 text-midnight sm:p-10">
 <div className="flex items-center gap-2">{stages.map((_,i)=><span key={i} className={'h-1 flex-1 rounded '+(i<=step?'bg-teal-700':'bg-teal-900/15')}/>)}<small className="ml-3 font-mono">0{step+1} / 03</small></div>
 <div aria-live="polite" className="my-9 flex-1"><motion.div key={step} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
 {step===1?<AlertTriangle className="text-amber-700"/>:<Check className="text-teal-700"/>}
 <h2 className="mt-4 text-3xl font-semibold">{title}</h2><p className="mt-4 leading-7 text-teal-950/75">{detail}</p></motion.div></div>
 <div className="flex gap-3"><button aria-label="Previous step" disabled={!step} onClick={()=>go(step-1)} className="rounded-xl border border-teal-900/30 p-3 disabled:opacity-30"><ChevronLeft/></button><button onClick={()=>go((step+1)%3)} className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-midnight px-3 py-4 text-sm font-semibold text-mint hover:bg-teal-900">{next}{step===2?<RotateCcw size={17}/>:<ArrowRight size={17}/>}</button></div>
 </section></div></main></MotionConfig>
}
