import CompanyDetails from "../components/CompanyDetails"
import { Link } from "react-router-dom"
import { motion, MotionConfig, useReducedMotion } from "motion/react"
import { ArrowUpRight, ScanBarcode, Thermometer, ClipboardCheck, Pill, Truck, Boxes } from "lucide-react"
import { industries } from "../data/industries"
import ParticleWave from "../components/home/ParticleWave"

const people = [
  { initials: "AF", role: "Founder", name: "Abel Oluchukwu Flourish",
    bio: "Leads the vision and product direction for Pharmavexis, with a focus on making medicine records easier to trace across organisations." },
  { initials: "UJ", role: "Co-founder", name: "Udeh Ada Joy",
    bio: "Helps shape strategy, development and delivery, bringing the day-to-day needs of pharmacy and distribution teams into product decisions." }
]


const frame = "mx-auto max-w-7xl px-6 sm:px-10"
const eyebrow = "text-xs font-bold uppercase tracking-[.16em]"
const label = eyebrow + " text-mint"
const title = "mt-3 text-3xl font-semibold leading-tight sm:text-4xl"
const button = "inline-flex items-center justify-center gap-3 rounded-xl px-5 py-3.5 text-sm font-semibold transition-colors"
const primary = button + " bg-mint text-midnight hover:bg-white"

const network = [
  { icon: ScanBarcode, name: "Traceability", x: 124, y: 87 },
  { icon: Boxes, name: "Inventory", x: 420, y: 87 },
  { icon: Thermometer, name: "Cold chain", x: 124, y: 343 },
  { icon: Truck, name: "Distribution", x: 420, y: 343 }
]

function MedicineNetwork() {
  const reduce = useReducedMotion()
  return <svg viewBox="0 0 544 430" className="mx-auto w-full max-w-[540px]" role="img"
    aria-label="A medicine connects to traceability, inventory, cold-chain and distribution records.">
    <defs>
      <radialGradient id="medicine-halo">
        <stop stopColor="#28eabe" stopOpacity=".33"/><stop offset="1" stopColor="#14b8a6" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="medicine-shell">
        <stop stopColor="#147467"/><stop offset=".18" stopColor="#a3f7bf"/><stop offset=".4" stopColor="#d7ffed"/>
        <stop offset=".72" stopColor="#54d3ac"/><stop offset="1" stopColor="#128575"/>
      </linearGradient>
      <linearGradient id="medicine-glass">
        <stop stopColor="#4ab9aa" stopOpacity=".5"/><stop offset=".3" stopColor="#bfffee" stopOpacity=".2"/>
        <stop offset=".7" stopColor="#052f30" stopOpacity=".7"/><stop offset="1" stopColor="#88fbda" stopOpacity=".4"/>
      </linearGradient>
      <pattern id="medicine-grid" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#9effda" opacity=".18"/>
      </pattern>
    </defs>
    <ellipse cx="272" cy="215" rx="269" ry="213" fill="url(#medicine-halo)"/>
    <rect x="14" y="20" width="515" height="395" fill="url(#medicine-grid)"/>
    {[105,144,192].map(r=><circle key={r} cx="272" cy="215" r={r} fill="none" stroke="#86eed1" strokeOpacity=".2" strokeDasharray={r===144?'3 7':'none'}/>)}
    <motion.g style={{transformOrigin:'272px 215px'}} animate={reduce?undefined:{rotate:360}} transition={{duration:38,repeat:Infinity,ease:'linear'}}>
      {[0,120,240].map(a=><g key={a} transform={'rotate('+a+' 272 215)'}>
        <circle cx="272" cy="71" r="10" fill="#a3f7bf" opacity=".12"/><circle cx="272" cy="71" r="4" fill="#a3f7bf"/>
      </g>)}
    </motion.g>
    {network.map(({x,y,name,icon:Icon},i)=>{
      const path='M'+x+' '+y+' V215 H272'
      return <g key={name}>
        <path d={path} fill="none" stroke="#73d4bc" opacity=".35"/>
        {!reduce && <motion.path d={path} fill="none" stroke="#a3f7bf" strokeWidth="2" strokeDasharray="24 255"
          animate={{strokeDashoffset:[24,-255]}} transition={{duration:3,delay:i*.45,repeat:Infinity,ease:'linear'}}/>}
        <rect x={x-87} y={y-24} width="174" height="48" rx="16" fill="#0c2d29" stroke="#356258"/>
        <Icon x={x-72} y={y-11} size={22} color="#a3f7bf"/>
        <text x={x-39} y={y+6} fontSize="17" fill="#e7fff7" fontWeight="500">{name}</text>
      </g>
    })}
    <motion.g animate={reduce?undefined:{y:[-4,4,-4]}} transition={{duration:5,repeat:Infinity,ease:"easeInOut"}}>
      <g transform="translate(272 215) rotate(38)">
        <path d="M-43 0V-48a43 43 0 0 1 86 0V0Z" fill="url(#medicine-shell)" stroke="#b2ffe1"/>
        <path d="M-42 3V48a42 42 0 0 0 84 0V3Z" fill="#0a342f" stroke="#9decd6"/>
        {Array.from({length:34},(_,i)=>{
          const y=14+Math.floor(i/6)*12
          return <circle key={i} cx={((i%6)-2.5)*(y>70?8:12)+Math.sin(i)*2} cy={y+Math.cos(i)*3}
            r={3+i%3} fill={i%3?'#a3f7bf':'#23d5b8'}/>
        })}
        <path d="M-42 3V48a42 42 0 0 0 84 0V3Z" fill="url(#medicine-glass)"/>
        <path d="M-29 -18V-45Q-29 -63 -15 -70M-29 15V46Q-29 62 -18 69" stroke="white" strokeWidth="5" strokeLinecap="round" opacity=".58" fill="none"/>
      </g>
    </motion.g>
  </svg>
}

const connections = [
  { icon: ScanBarcode, heading: "Product & batch", modules: "Product verification + batch tracking",
    body: "Compare product identifiers with reference records, then follow each batch from its origin to the sites that received it." },
  { icon: Boxes, heading: "Stock & expiry", modules: "Inventory intelligence + expiry management",
    body: "Match stock levels at each site with expiry dates and local demand. Teams can spot surplus stock while there is still time to review it." },
  { icon: Truck, heading: "Storage & transit", modules: "Cold-chain monitoring + shipment visibility",
    body: "Connect storage readings to dispatch and receipt records. If a temperature alert occurs, reviewers can identify the shipment and products involved." }
]

const audience: Record<string,string> = {
  manufacturers: "Pharmaceutical manufacturers",
  distributors: "Distributors and wholesalers",
  pharmacies: "Pharmacies",
  hospitals: "Hospitals and other healthcare organisations"
}

export default function About() {
  return <MotionConfig reducedMotion="user"><main>
    <section className="bg-[radial-gradient(ellipse_at_78%_42%,#10443877,transparent_57%)]">
      <div className={frame+" grid items-center gap-4 py-10 sm:py-14 lg:grid-cols-[1.17fr_1fr] lg:gap-8"}>
        <header>
          <p className="pv-tag">About Pharmavexis</p>
          <h1 className="mt-5 max-w-[720px] text-[clamp(2.05rem,4vw,3.65rem)] font-semibold leading-[1.07] text-balance">
            Protecting the integrity of medicines. <span className="text-mint">Connecting the pharmaceutical supply chain.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#d3e6de] sm:text-lg">
            Pharmavexis is an intelligent pharmaceutical supply chain and product integrity platform. It connects product and batch records, inventory, storage conditions and distribution in one place.
          </p>
          <p className="mt-3 max-w-xl leading-7 text-muted">From manufacturers to hospitals, teams can see where medicines are, how they were handled and which risks need attention.</p>
          <Link to="/platform" className={primary+" mt-6"}>Discover the platform <ArrowUpRight size={18}/></Link>
        </header>
        <MedicineNetwork/>
      </div>
    </section>

    <section className="border-y border-white/10 bg-[#0a1e12]">
      <div className={frame+" grid gap-6 py-10 lg:grid-cols-[.85fr_1.4fr] lg:gap-16"}>
        <div><p className={label}>The problem</p><h2 className={title}>Medicines move between teams. Records often stay behind.</h2></div>
        <div className="space-y-4 self-center leading-7 text-[#c1d6d0]">
          <p>When warehouses, carriers and pharmacies keep separate records, a delivery receipt may tell you what arrived without revealing a cold-chain failure in transit. Tracing an affected batch across sites can mean piecing together several logs.</p>
          <p>Inventory gaps also hide waste. One location may order more medicine while the same product approaches expiry on another shelf.</p>
        </div>
      </div>
    </section>

    <section className={frame+" py-12"}>
      <p className={label}>Our solution</p>
      <h2 className={title}>One product record connects the work.</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {connections.map(({icon:Icon,heading,modules,body},i)=>
          <motion.div key={heading} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.09,duration:.45}}
            className="relative border-l border-mint/20 pl-5 md:border-t md:border-l-0 md:pt-5 md:pl-0">
            <Icon className="mb-3 text-mint" size={25}/>
            <h3 className="text-2xl font-semibold">{heading}</h3>
            <p className="mt-2 text-sm font-medium text-mint">{modules}</p>
            <p className="mt-3 text-[15px] leading-6 text-muted">{body}</p>
          </motion.div>)}
      </div>
      <div className="mt-7 flex items-start gap-4 rounded-2xl border border-mint/20 bg-emerald-dark p-5 sm:items-center">
        <ClipboardCheck className="shrink-0 text-mint"/>
        <p className="leading-6 text-[#d3e6de]"><strong className="text-white">Quality oversight</strong> brings these records together so teams can investigate exceptions, coordinate recalls and document decisions.</p>
      </div>
    </section>

    <section className={frame+" pb-12"}>
      <p className={label}>Who we serve</p>
      <h2 className={title}>From production to patient care</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map(({id,image,href})=>
          <Link key={id} to={href} className="group relative isolate flex min-h-44 items-end overflow-hidden rounded-2xl bg-emerald-dark p-5 lg:min-h-56">
            <img loading="lazy" alt="" src={'.'+image} className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"/>
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#02110f] via-[#031510]/65 to-transparent"/>
            <ArrowUpRight className="absolute top-4 right-4 rounded-full bg-midnight/80 p-2 text-mint" size={36}/>
            <h3 className="text-xl leading-tight font-semibold">{audience[id]}</h3>
          </Link>)}
      </div>
    </section>

    <section className="bg-[#10321d]">
      <div className={frame+" grid gap-8 py-11 md:grid-cols-2 md:gap-14"}>
        <div><h2 className={label}>Our mission</h2>
          <p className="mt-4 font-heading text-2xl leading-snug font-medium">Protect medicine integrity and reduce preventable losses by giving teams the information they need to make better decisions.</p></div>
        <div><h2 className={label}>Our vision</h2>
          <p className="mt-4 font-heading text-2xl leading-snug font-medium">A transparent pharmaceutical supply chain where every organisation can trace a medicine’s journey and understand how it was handled.</p></div>
      </div>
    </section>

    <Founders/>
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-40"><ParticleWave/></div>
      <div className={frame+" flex flex-wrap items-center justify-between gap-7 py-14"}>
        <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl">See how Pharmavexis connects your operations.</h2>
        <div className="flex flex-wrap gap-3">
          <Link className={primary} to="/platform">Explore the platform <ArrowUpRight size={18}/></Link>
          <Link className={button+" border border-mint/40 bg-midnight/75 hover:bg-emerald-dark"} to="/request-demo">Request a demo</Link>
        </div>
      </div>
    </section>
  </main></MotionConfig>
}

export function Founders(){
  return (
    <>
    <section className="bg-white text-[#092521]">
      <div className={frame+" py-14 sm:py-16"}>
        <p className={eyebrow+" text-teal-700"}>The people behind Pharmavexis</p>
        <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Meet the people building Pharmavexis.</h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#49645e]">Our founders share a goal of making it easier for the people responsible for medicines to find missing information and act on it together.</p>
        <div className="mt-9 grid max-w-5xl gap-5 md:grid-cols-2">{people.map((person,i)=>
          <motion.article key={person.name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.12*i,duration:.4}}
            className="group rounded-[20px] border border-[#d3e8dd] bg-[#f6faf7] p-7 transition-shadow hover:shadow-lg sm:p-8">
            <div aria-hidden="true" className="mb-6 flex items-center justify-between text-teal-700">
              <span className="grid size-14 place-items-center rounded-full bg-[#e1f6ec] text-sm font-bold">{person.initials}</span>
              <span className="grid size-10 place-items-center rounded-full border border-[#d3e8dd] bg-white transition-transform group-hover:rotate-12"><Pill size={18}/></span>
            </div>
            <p className={eyebrow+" text-teal-700"}>{person.role}</p>
            <h3 className="mt-3 text-2xl font-semibold">{person.name}</h3>
            <p className="mt-3 text-[15px] leading-7 text-[#49645e]">{person.bio}</p>
          </motion.article>)}</div>
      </div>
    </section>
    <CompanyDetails/>
    </>
  )
}
