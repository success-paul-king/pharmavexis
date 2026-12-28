import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { Pause, Play } from "lucide-react"
import { gsap } from "gsap"

const phrases = [
  "Medicine integrity.",
  "Supply chain intelligence.",
  "Complete batch visibility.",
  "Smarter pharmaceutical operations."
]

export default function Headline() {
  const text = useRef<HTMLSpanElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  useEffect(()=>{
    const node=text.current
    if(!node || reduced) return
    const tl=gsap.timeline({repeat:-1,repeatDelay:0.2})
    timeline.current=tl
    const visibility=new IntersectionObserver(([entry])=>{ if(!entry.isIntersecting) tl.pause(); else if(!node.hasAttribute("data-paused")) tl.resume() })
    visibility.observe(node)
    for (const phrase of phrases) {
      const cursor={length:0}
      const update=()=>{node.textContent=phrase.slice(0,Math.round(cursor.length))}
      tl.to(cursor,{length:phrase.length,duration:phrase.length*.045,ease:"none",onUpdate:update})
        .to(cursor,{length:0,duration:.35,delay:2.5,ease:"none",onUpdate:update})
    }
    return ()=>{visibility.disconnect();tl.kill();node.textContent=phrases[0]}
  },[reduced])
  return <>
    <h1 className="text-[clamp(1.85rem,8.4vw,3.8rem)] font-semibold leading-[1.04] tracking-[-.05em] lg:text-[clamp(2.6rem,4.15vw,4rem)]">
      <span className="sr-only">Medicine integrity and pharmaceutical supply chain intelligence.</span>
      <span aria-hidden className="relative grid text-mint">
        {phrases.map(phrase=><span key={phrase} className="invisible col-start-1 row-start-1">{phrase}</span>)}
        <span className="col-start-1 row-start-1"><span ref={text} data-paused={paused?"yes":undefined}>{phrases[0]}</span>{!reduced&&<span className="inline-block h-[.85em] w-0.5 bg-mint"/>}</span>
      </span>
    </h1>
    {!reduced&&<button type="button" className="mt-1 inline-flex items-center gap-2 rounded-lg py-2 text-xs text-muted hover:text-mint"
      onClick={()=>{timeline.current?.paused(!paused);setPaused(!paused)}}>
      {paused?<Play size={13}/>:<Pause size={13}/>}{paused?'Resume':'Pause'} headline
    </button>}
  </>
}
