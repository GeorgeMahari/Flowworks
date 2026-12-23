import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from 'react'
import { icons, type IconName } from './icons'

export function Icon({ name, size = 24, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className={`icon icon-${name} shrink-0 ${className}`}>
      <path d={icons[name]} />
    </svg>
  )
}

export function Logo() {
  return (
    <svg viewBox="0 0 32 24" width={32} height={24} aria-hidden="true">
      <path d="M5 5h7a4 4 0 0 1 4 4v6a4 4 0 0 0 4 4h7" fill="none" stroke="var(--c-ink)" strokeWidth={2.5} />
      <circle cx={5} cy={5} r={4} fill="var(--c-ink)" /><circle cx={27} cy={19} r={4} fill="var(--c-current)" />
    </svg>
  )
}

/** Tells whether an element is on screen; with `once` it stays true. */
export function useInView(ref: RefObject<Element | null>, { once = false, margin = '0px', threshold = 0 } = {}) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return
      setInView(entry.isIntersecting)
      if (entry.isIntersecting && once) observer.disconnect()
    }, { rootMargin: margin, threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, once, margin, threshold])
  return inView
}

/** False while the prerendered page hydrates, then the real answer. */
export function useMedia(query: string) {
  const subscribe = useCallback((changed: () => void) => {
    const list = matchMedia(query)
    list.addEventListener('change', changed)
    return () => list.removeEventListener('change', changed)
  }, [query])
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false)
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

export function SectionTitle({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '99999px 0px -12% 0px' })
  return (
    <div ref={ref}>
      <h2 className={`h2 wipe ${seen ? 'in' : ''}`}>{title}</h2>
      {text && <p className="lede">{text}</p>}
      {children}
    </div>
  )
}

const toastEvent = 'flowworks:toast'
export const toast = (text: string) => dispatchEvent(new CustomEvent(toastEvent, { detail: text }))

export async function copy(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast(message)
  } catch {
    toast('Your browser blocked copying. Select the text instead.')
  }
}

export function Toaster() {
  const [item, setItem] = useState({ id: 0, text: '' })
  useEffect(() => {
    const show = (event: Event) => setItem((last) => ({ id: last.id + 1, text: (event as CustomEvent<string>).detail }))
    addEventListener(toastEvent, show)
    return () => removeEventListener(toastEvent, show)
  }, [])
  useEffect(() => {
    if (!item.text) return
    const timer = setTimeout(() => setItem((last) => ({ ...last, text: '' })), 4000)
    return () => clearTimeout(timer)
  }, [item])
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-50 flex justify-center">
      {item.text && <p key={item.id} className="toast flex items-center gap-3 rounded-node bg-ink px-5 py-3 text-sm text-paper"><Icon name="check" size={20} />{item.text}</p>}
    </div>
  )
}
