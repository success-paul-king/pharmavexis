import { ArrowUpRight } from "lucide-react"

type Details = {year:string,location:string,companyUrl:string,founderUrl:string}
const verified: Details = {year:"",location:"",companyUrl:"",founderUrl:""}

export default function CompanyDetails(){
  const local=location.protocol==="file:" || ["localhost","127.0.0.1"].includes(location.hostname)
  const details=(local && (window as Window & {companyDetails?:Details}).companyDetails)||verified
  const {year,location:address,companyUrl,founderUrl}=details
  if(!year&&!address&&!companyUrl&&!founderUrl)return null
  return <div className="bg-[#0c2115]">
    <div className="pv-width flex flex-wrap items-center gap-x-10 gap-y-5 py-8">
      {year&&<p><span className="block text-xs uppercase tracking-widest text-muted">Founded</span>{year}</p>}
      {address&&<p className="mr-auto"><span className="block text-xs uppercase tracking-widest text-muted">Headquarters</span>{address}</p>}
      {[[companyUrl,"Pharmavexis"],[founderUrl,"Abel Oluchukwu Flourish"]].map(([url,name])=>url&&
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-mint">
          {url.includes('/search/')?'Find '+name+' on LinkedIn':name+' on LinkedIn'} <ArrowUpRight size={15}/>
        </a>)}
    </div>
  </div>
}
