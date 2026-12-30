import { industries } from "../../data/industries"
import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

export default function CompactIndustries(){
  return <section className="pv-width pv-section">
    <span className="pv-tag">Industries</span>
    <h2 className="pv-title">From production <em>to patient care.</em></h2>
    <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {industries.map(({label,image,href,features})=>
        <Link key={href} className="group relative isolate flex min-h-52 flex-col justify-end overflow-hidden rounded-xl border border-white/15 p-4 sm:min-h-64 sm:p-6" to={href}>
          <img loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition duration-700 motion-safe:group-hover:scale-110" src={'.'+image} alt=""/>
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#031009] via-[#031009]/70 to-transparent"/>
          <ArrowUpRight className="absolute top-4 right-4 rounded-full bg-midnight/80 p-2 text-mint" size={34}/>
          <h3 className="text-[clamp(.92rem,3.5vw,1.45rem)] font-bold">{label}</h3>
          <p className="mt-2 text-xs leading-5 text-[#caddcf] sm:text-sm">{features[0]}</p>
        </Link>)}
    </div>
  </section>
}
