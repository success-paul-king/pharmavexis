import About from "./pages/About"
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
  const title=navigation.flatMap(g=>g.items??[]).find(i=>i.href===pathname)?.title ?? pathname.split('/').pop()?.replaceAll('-',' ')
  document.title=title ? title.charAt(0).toUpperCase()+title.slice(1)+' | Pharmavexis':'Pharmavexis | Pharmaceutical Intelligence'
 },[pathname])
 return <Routes><Route element={<WebsiteLayout/>}>
 <Route path="company/about" element={<About/>}/>
 <Route path="demo" element={<Demo/>}/>
 <Route index element={<Home/>}/>
 <Route path="platform" element={<Platform/>}/>
 <Route path="platform/cold-chain" element={<ColdChain/>}/>
 <Route path="technology" element={<Technology/>}/>
 <Route path="security" element={<Security/>}/>
 <Route path="pricing" element={<Pricing/>}/>
 {['contact','request-demo','signup','login'].map(p=><Route key={p} path={p} element={<Contact key={pathname}/>}/>)}
 {Object.entries({about:'company/about',careers:'company/careers',insights:'resources/insights','industries/hospitals':'industries/healthcare'}).map(([from,to])=><Route key={from} path={from} element={<Navigate replace to={'/'+to}/>}/>)}
 <Route path="*" element={<Directory key={pathname}/>}/>
 </Route></Routes>
}
export default function App(){return <HashRouter><Site/></HashRouter>}
