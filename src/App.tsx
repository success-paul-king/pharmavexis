import Signup from "./pages/Signup"
import Intelligence from "./pages/Intelligence"
import {Portfolio, CaseStudy} from "./pages/Work"
import {studies} from "./data/studies"
import {MotionConfig} from "motion/react"
import {Link} from "react-router-dom"
import About, {Founders} from "./pages/About"
import Demo from "./pages/Demo"
import { HashRouter, Routes, Route, useLocation, Navigate } from "react-router-dom"
import { useLayoutEffect } from "react"
import WebsiteLayout from "./components/layout/WebsiteLayout"
import Home from "./pages/Home"
import Platform from "./pages/Platform"
import ColdChain from "./pages/ColdChain"
import Pricing from "./components/home/PricingSection"
import Technology from "./components/home/TechnologySection"
import Security from "./components/home/SecuritySection"
import Directory from "./pages/Directory"
import Contact from "./pages/Contact"
import {navigation} from "./data/navigation"

function Site(){
 const {pathname}=useLocation()
 useLayoutEffect(()=>{
  window.scrollTo({top:0,behavior:"instant"})
  const study=pathname.startsWith('/company/our-work/')?studies.find(s=>pathname.endsWith('/'+s.slug)):undefined
  const entry=navigation.flatMap(g=>g.items??[]).find(i=>i.href===pathname)
  const title=({"/ai":"AI demand forecasting","/signup":"Sign up"} as Record<string,string>)[pathname] ?? study?.name ?? entry?.title ?? pathname.split('/').pop()?.replaceAll('-',' ')
  document.querySelector('meta[name="description"]')?.setAttribute('content',
    study ? study.title+'. Fictional implementation. '+study.profile :
    entry?.description ?? 'Explore Pharmavexis pharmaceutical intelligence for medicine integrity, inventory, storage and distribution.')
  document.title=title ? title.charAt(0).toUpperCase()+title.slice(1)+' | Pharmavexis':'Pharmavexis | Pharmaceutical Intelligence'
 },[pathname])
 return <Routes><Route element={<WebsiteLayout/>}>
 <Route path="company/leadership" element={<main><h1 className="sr-only">Leadership</h1><Founders/><div className="mx-auto flex max-w-7xl gap-8 px-8 py-9 text-mint"><Link to="/company/about">About Us →</Link><Link to="/company/our-work">Our Work →</Link></div></main>}/>
 <Route path="company/our-work" element={<Portfolio/>}/>
 <Route path="company/our-work/:slug" element={<CaseStudy/>}/>
 <Route path="company/about" element={<About/>}/>
 <Route path="signup" element={<Signup/>}/>
 <Route path="ai" element={<Intelligence/>}/>
 <Route path="demo" element={<Demo/>}/>
 <Route index element={<Home/>}/>
 <Route path="platform" element={<Platform/>}/>
 <Route path="platform/cold-chain" element={<ColdChain/>}/>
 <Route path="technology" element={<main><Technology/></main>}/>
 <Route path="security" element={<main><Security/></main>}/>
 <Route path="pricing" element={<main><Pricing/></main>}/>
 {['contact','request-demo','login'].map(p=><Route key={p} path={p} element={<Contact key={pathname}/>}/>)}
 {Object.entries({'our-work':'company/our-work',leadership:'company/leadership',about:'company/about',careers:'company/careers',insights:'resources/insights','industries/hospitals':'industries/healthcare'}).map(([from,to])=><Route key={from} path={from} element={<Navigate replace to={'/'+to}/>}/>)}
 <Route path="*" element={<Directory key={pathname}/>}/>
 </Route></Routes>
}
export default function App(){return <MotionConfig reducedMotion="user"><HashRouter><Site/></HashRouter></MotionConfig>}
