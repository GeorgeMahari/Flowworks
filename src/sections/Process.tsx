import { LazyMotion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef, useState } from 'react'
import { SectionTitle, useMedia, useReducedMotion } from '../components/ui'
import { process } from '../content'

const features = () => import('../motion-features').then((file) => file.default)

export function Process() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 80%', 'end 60%'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 40 })
  const reduced = useReducedMotion()
  const wide = useMedia('(min-width: 1024px)')
  const [reached, setReached] = useState(-1)
  const fill = reduced ? scrollYProgress : smooth
  useMotionValueEvent(fill, 'change', (value) => setReached(value <= 0.005 ? -1 : Math.floor(value * process.steps.length + 0.02)))
  return (
    <section id="process" className="band entry border-t-[1.5px] border-ink">
      <div className="wrap">
        <SectionTitle title={process.title} text={process.text} />
        <LazyMotion features={features} strict>
          <ol ref={list} className="process mt-14">
            <li aria-hidden="true" className="process-wire"><m.span style={wide ? { scaleX: fill, scaleY: 1 } : { scaleX: 1, scaleY: fill }} /></li>
            {process.steps.map((step, i) => (
              <li key={step.title} className="process-step" data-on={i <= reached}>
                <span aria-hidden="true" className="process-port" />
                <h3 className="text-lg">{step.title}</h3>
                <p className="mt-2 text-graphite">{step.text}</p>
                <p className="mt-4 border-t border-rule/50 pt-3 text-sm"><span className="block font-semibold">You receive</span>{step.deliverable}</p>
              </li>
            ))}
          </ol>
        </LazyMotion>
      </div>
    </section>
  )
}
