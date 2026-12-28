import {useState} from 'react'
import {useLocation,Link} from 'react-router-dom'

export default function Contact(){
 const {pathname,search}=useLocation()
 const plan=new URLSearchParams(search).get('plan')
 const title=pathname==='/request-demo'?'Request a demo':pathname==='/contact'?'Contact our team':'Request access'
 const [draft,setDraft]=useState('')
 return <main className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
 <div><p className="mb-6 font-semibold text-mint">PHARMAVEXIS / ENQUIRIES</p><h1 className="text-5xl font-semibold">{title}</h1>
 <p className="my-6 max-w-md text-lg leading-8 text-muted">Prepare {plan?'a '+plan+' plan':'your'} enquiry for the team. This offline form creates a draft on your device. It does not send a message or create an account.</p>
 <Link className="text-mint" to="/demo">Try the interactive demo →</Link></div>
 <form className="grid gap-5 rounded-3xl border border-mint/20 bg-emerald-dark p-7" onChange={()=>setDraft('')} onSubmit={e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 setDraft([title,plan?'Plan: '+plan:'',...Array.from(data,([k,v])=>k+': '+v)].join('\n'))
 }}>
 {['Name','Work email','Organisation'].map(k=><label key={k}>{k}<input required maxLength={120} type={k==='Work email'?'email':'text'} name={k} className="mt-2 block w-full rounded-lg border border-white/20 bg-midnight p-3"/></label>)}
 <label>What would you like to discuss?<textarea required name="Message" maxLength={1500} rows={4} className="mt-2 block w-full rounded-lg border border-white/20 bg-midnight p-3"/></label>
 <small className="text-muted">Leave out patient details and confidential information.</small>
 <button className="cursor-pointer rounded-xl bg-mint p-4 font-semibold text-midnight">Prepare enquiry</button>
 {draft&&<div role="status"><pre className="mb-5 whitespace-pre-wrap break-all text-sm">{draft}</pre><a className="text-mint underline" download="Pharmavexis-enquiry.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(draft)}>Download draft</a> · <a className="text-mint underline" href={'mailto:?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(draft)}>Open email app</a></div>}
 </form></main>
}
