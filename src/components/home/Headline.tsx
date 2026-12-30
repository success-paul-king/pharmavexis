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
        .to(cursor,{length:0,duration:.35,delay:3.8,ease:"none",onUpdate:update})
    }
    return ()=>{visibility.disconnect();tl.kill();node.textContent=phrases[0]}
  },[reduced])
  return <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#bed3c4]">
    {!reduced&&<button type="button" className="grid size-7 place-items-center rounded-full border border-white/20 hover:text-mint"
      aria-label={paused?'Resume headline':'Pause headline'}
      onClick={()=>{timeline.current?.paused(!paused);setPaused(!paused)}}>
      {paused?<Play size={12}/>:<Pause size={12}/>}
    </button>}
    <span ref={text} data-paused={paused?"yes":undefined}>{phrases[0]}</span>
  </div>
}
