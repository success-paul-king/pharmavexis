import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { motion } from "motion/react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { studies, type Study } from "../data/studies"
import { navigation } from "../data/navigation"
import Operations from "../components/Operations"
import AnimatedCounter from "../components/ui/AnimatedCounter"

const frame = "mx-auto max-w-7xl px-5 sm:px-9"
const label = "text-xs font-semibold uppercase tracking-[.17em] text-mint"
const heading = "text-3xl font-semibold leading-tight sm:text-4xl"
const note = "Fictional organisations · Illustrative implementations and results"
const categories = ["All Work", ...studies.map(s=>s.category)]
const path = (s:Study)=>"/company/our-work/"+s.slug

function Identity({study:s}:{study:Study}) {
  return <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-midnight/90 px-3 py-2 font-heading font-semibold backdrop-blur-md" style={{color:s.color}}>
    <s.mark size={22} strokeWidth={2.4}/>{s.name}
  </span>
}

export function Highlights() {
  return <section className="border-y border-mint/10 bg-[#092019]">
    <div className={frame+" flex flex-wrap items-center gap-x-8 gap-y-4 py-7"}>
      <div className="mr-auto"><h2 className="text-2xl font-semibold">Implementation highlights</h2><p className="mt-1 text-sm text-muted">Explore fictional deployments.</p></div>
      {[studies[0],studies[4]].map(s=><Link key={s.slug} to={path(s)} className="group flex items-center gap-3 text-sm hover:text-mint">
        <s.mark color={s.color}/><span><b className="block">{s.name}</b>{s.title}</span><ArrowUpRight size={16}/>
      </Link>)}
      <Link to="/company/our-work" className="text-sm font-semibold text-mint">View all work →</Link>
    </div>
  </section>
}

export function Portfolio() {
  const [filter,setFilter]=useState(categories[0])
  const [selected,setSelected]=useState(studies[0])
  const visible=studies.filter(s=>filter===categories[0]||s.category===filter)
  return <main>
    <header className="relative isolate overflow-hidden border-b border-mint/15">
      <img alt="" src="./images/challenges/supply-chain.jpg" className="absolute inset-0 -z-20 size-full object-cover object-center opacity-75"/>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-midnight via-midnight/90 to-midnight/35"/>
      <div className={frame+" py-12 sm:py-16"}>
        <p className={label}>Our Work</p>
        <h1 className="mt-5 text-[clamp(2rem,4.6vw,4rem)] leading-[1.08] font-semibold">Intelligence in action. <span className="block text-mint">Integrity in every batch.</span></h1>
        <p className="mt-5 max-w-xl text-lg leading-7">Explore how connected pharmaceutical intelligence brings visibility, accountability and control to complex medicine supply chains.</p>
        <p className="mt-5 text-xs text-[#cee3db]">{note}</p>
      </div>
    </header>
    <section aria-label="Implementation portfolio" className={frame+" py-9"}>
      <div className="mb-7 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>{setFilter(c);setSelected(studies.find(s=>s.category===c)??studies[0])}} aria-pressed={filter===c}
        className={'rounded-full border px-4 py-2 text-sm '+(filter===c?'border-mint bg-mint font-semibold text-midnight':'border-white/15 hover:border-mint')}>{c}</button>)}</div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((s,i)=><motion.article key={s.slug} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.06}}>
          <Link to={path(s)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b211d] transition hover:border-mint/60 hover:shadow-[0_8px_45px_#00a98218]">
            <div className="relative flex h-44 items-end overflow-hidden p-4">
              <img className="absolute inset-0 size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" loading={i>2?'lazy':'eager'} src={'./images/'+s.image+'.jpg'} alt=""/>
              <div className="absolute inset-0 bg-linear-to-t from-midnight/65 to-transparent"/>
              <div className="relative"><Identity study={s}/></div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className={label} style={{color:s.color}}>{s.category}</p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight">{s.title}</h2>
              <p className="my-4 text-sm leading-6 text-muted">{s.profile}</p>
              <span className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-mint">Explore case study <ArrowUpRight size={18}/></span>
            </div>
          </Link>
        </motion.article>)}
      </div>
    </section>
    <section className={frame+" pb-14"}>
      <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className={heading}>Explore the operations dashboard</h2>
        <select aria-label="Dashboard organisation" value={selected.slug} className="max-w-full rounded-lg border border-mint/30 bg-midnight p-3" onChange={e=>setSelected(studies.find(s=>s.slug===e.target.value)!)}>
          {studies.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>
      </div>
      <Operations key={selected.slug} study={selected}/>
    </section>
  </main>
}

export function CaseStudy(){
  const {slug}=useParams()
  const s=studies.find(entry=>entry.slug===slug)
  if(!s)return <main className={frame+" py-20"}><h1 className={heading}>Case study unavailable</h1><Link to="/company/our-work">View all work →</Link></main>
  const [metric,before,after,unit]=s.outcome
  return <main className={frame+" py-10"}>
    <Link className={label} to="/company/our-work">← Our Work</Link>
    <header className="my-8 grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
      <div><Identity study={s}/><p className="mt-4 text-sm text-muted">{s.category} · Fictional implementation</p>
        <h1 className="my-4 text-4xl font-semibold leading-tight sm:text-5xl">{s.title}</h1>
        <p className="text-lg leading-7 text-muted">{s.profile}</p></div>
      <img className="h-60 w-full rounded-3xl object-cover sm:h-72" alt="" src={'./images/'+s.image+'.jpg'}/>
    </header>
    <div className="grid gap-8 border-y border-white/10 py-8 md:grid-cols-2">
      {[["The challenge",s.challenge],["The implementation",s.implementation]].map(([t,p])=><section key={t}><h2 className="text-2xl font-semibold">{t}</h2><p className="mt-3 leading-7 text-muted">{p}</p></section>)}
    </div>
    <section className="my-10"><h2 className={heading}>Implementation timeline</h2>
      <ol className="my-6 grid gap-5 md:grid-cols-3">{s.workflow.map((step,i)=><motion.li key={step} initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} className="border-l border-mint/35 pl-5">
        <p className={label}>Weeks {i*2+1}–{i*2+2}</p><p className="mt-2 leading-6">{step}</p></motion.li>)}</ol>
    </section>
    <section><h2 className={heading+" mb-5"}>Operational dashboard</h2><Operations key={slug} study={s}/></section>
    <div className="my-9 grid gap-6 md:grid-cols-2">
      <section className="rounded-3xl border border-white/10 bg-[#0b221d] p-6">
        <h2 className={label}>Illustrative outcome</h2><p className="my-4">{metric}</p>
        <div className="flex items-center gap-5 text-3xl font-semibold"><span>{before} {unit}</span><ArrowRight/><span style={{color:s.color}}><AnimatedCounter value={after}/> {unit}</span></div>
        <p className="mt-3 text-sm text-muted">Baseline compared with the end of week six</p>
      </section>
      <section className="p-3"><h2 className={label}>Related capabilities</h2>
        {s.capabilities.map(k=>{const url='/platform/'+k;return <Link key={k} to={url} className="mt-4 flex justify-between border-b border-white/10 pb-3 hover:text-mint">{navigation[0].items?.find(m=>m.href===url)?.title}<ArrowUpRight size={18}/></Link>})}
      </section>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-4"><Link to="/company/our-work" className="text-mint">← All implementations</Link><Link to="/request-demo" className="rounded-xl bg-mint px-6 py-4 font-semibold text-midnight">Request a demo →</Link></div>
  </main>
}
