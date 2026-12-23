import { useEffect, useState, type ReactNode } from 'react'
import { Icon } from '../components/ui'
import { intents, simulator, steps, type StepId } from '../content'
import { workWeek, type Results } from '../lib/compose'

interface Props { results: Results; active: boolean; reduced: boolean }

/** Types text out while the step runs. The full text keeps its space, so nothing moves. */
function Typed({ text, active, ms }: { text: string; active: boolean; ms: number }) {
  const [length, setLength] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, Math.max(0, now - start) / ms)
      setLength(Math.round(text.length * progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [text, active, ms])
  if (!active) return <p className="whitespace-pre-line">{text}</p>
  return (
    <p aria-hidden="true" className="whitespace-pre-line">
      {text.slice(0, length)}<span className="text-signal">|</span><span className="invisible">{text.slice(length)}</span>
    </p>
  )
}

const Note = ({ review, children }: { review: boolean; children: ReactNode }) => (
  <p className="mt-4 flex gap-2 text-sm text-graphite"><Icon name={review ? 'alert' : 'person'} size={20} className="mt-px text-ink" />{children}</p>
)

function FormResult({ results: { form } }: Props) {
  return (
    <dl className="grid gap-3 [&_dd]:break-words [&_dt]:text-sm [&_dt]:text-graphite">
      <div className="print"><dt>Name</dt><dd>{form.name}</dd></div>
      {form.company && <div className="print [animation-delay:120ms]"><dt>Company</dt><dd>{form.company}</dd></div>}
      <div className="print [animation-delay:240ms]"><dt>Message</dt><dd>{form.message}</dd></div>
    </dl>
  )
}

function ClassifyResult({ results, active }: Props) {
  const { message } = results.form
  const { matches, confidence } = results.classification
  const parts: ReactNode[] = []
  let at = 0
  matches.forEach((m, i) => {
    parts.push(message.slice(at, m.start), <mark key={m.start} className="rounded-[3px] bg-wash px-0.5 font-semibold text-signal" style={active ? { animation: `print 300ms ${400 + i * 250}ms both` } : undefined}>{message.slice(m.start, m.end)}</mark>)
    at = m.end
  })
  parts.push(message.slice(at))
  const percent = Math.round(confidence * 100)
  return (
    <>
      <p className="break-words">{parts}</p>
      <div className="mt-5" style={active ? { animation: 'print 400ms 1300ms both' } : undefined}>
        <p className="text-lg leading-tight font-[650]">{results.review ? simulator.review : intents[results.classification.intent].label}</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-recess"><span className="block h-full bg-ink" style={{ width: `${percent}%` }} /></span>
          <span className="font-mono text-xs">{percent}% sure</span>
        </div>
        {results.review && <Note review>{simulator.reviewNote}</Note>}
        <p className="mt-3 text-xs text-graphite">{simulator.simulated}</p>
      </div>
    </>
  )
}

function CrmResult({ results: { crm } }: Props) {
  return (
    <table className="w-full table-fixed text-left text-sm [&_td]:px-2 [&_td]:py-2.5 [&_td]:align-top [&_td]:break-words [&_th]:px-2 [&_th]:pb-2 [&_th]:font-semibold">
      <caption className="sr-only">Customer list with the new row first</caption>
      <thead><tr className="border-b-[1.5px] border-ink"><th scope="col">Customer</th><th scope="col">Type</th><th scope="col" className="hidden sm:table-cell">Owner</th></tr></thead>
      <tbody>
        {[crm, ...simulator.crmRows].map((row, i) => (
          <tr key={i} className={i === 0 ? 'print bg-wash [animation-delay:350ms]' : 'border-t border-recess text-graphite'}>
            <td><span className="font-semibold">{row.name}</span><br />{row.company}</td><td>{row.status}</td><td className="hidden sm:table-cell">{row.owner}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function EmailResult({ results, active, reduced }: Props) {
  const ms = (steps.find((s) => s.id === 'email')?.playMs ?? 0) - 500
  return (
    <>
      <p className="border-b border-recess pb-2 text-sm"><span className="text-graphite">To </span>{results.form.name}</p>
      <p className="mb-3 border-b border-recess py-2 text-sm"><span className="text-graphite">Subject </span><strong>{results.email.subject}</strong></p>
      <Typed text={results.email.body} active={active && !reduced} ms={ms} />
      <Note review={results.review}>{results.review ? simulator.reviewNote : simulator.approveNote}</Note>
    </>
  )
}

function ChatResult({ results }: Props) {
  return (
    <>
      <p className="border-b border-recess pb-2 text-sm font-semibold">{simulator.channel}</p>
      <div className="mt-4 flex gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-node bg-ink text-paper"><Icon name="chat" size={20} /></span>
        <div className="min-w-0">
          <p className="text-sm"><strong>{simulator.bot}</strong> <span className="text-graphite">just now</span></p>
          <p className="print mt-1 break-words [animation-delay:300ms]">{results.chat}</p>
        </div>
      </div>
    </>
  )
}

const day = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const full = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

function FollowUpResult({ results: { followUp } }: Props) {
  const booked = Number(simulator.followUpTime.slice(0, 2)) - 9
  return (
    <>
      <div aria-hidden="true" className="grid grid-cols-[36px_repeat(5,minmax(0,1fr))] text-xs">
        <span />
        {workWeek(followUp.date).map((date) => <span key={date.getTime()} className="pb-2 text-center font-semibold">{day.format(date)}<br />{date.getDate()}</span>)}
        {[0, 1, 2, 3].flatMap((row) => [
          <span key={`h${row}`} className="pt-1 font-mono text-[11px] text-graphite">{String(9 + row).padStart(2, '0')}</span>,
          ...workWeek(followUp.date).map((date, column) => {
            const mine = row === booked && date.getTime() === followUp.date.getTime()
            const meeting = simulator.meetings[column]?.find((m) => m.row === row)
            return (
              <span key={`${row}-${column}`} className="h-12 border-t border-l border-recess p-0.5">
                {mine ? <span className="book flex h-full items-center justify-center rounded-[4px] bg-ink text-paper"><Icon name="check" size={18} /></span>
                  : meeting && <span className="block h-full overflow-hidden rounded-[4px] bg-recess p-1 leading-tight text-graphite"><span className="hidden sm:block">{meeting.title}</span></span>}
              </span>
            )
          }),
        ])}
      </div>
      <p className="mt-4"><strong>{followUp.title}</strong><br /><span className="text-graphite">{full.format(followUp.date)}, {simulator.followUpTime}</span></p>
    </>
  )
}

const views: Record<StepId, (props: Props) => ReactNode> = { form: FormResult, classify: ClassifyResult, crm: CrmResult, email: EmailResult, chat: ChatResult, followup: FollowUpResult }

export function Result({ step, ...props }: Props & { step: number }) {
  const id = steps[step]?.id
  if (!id) return null
  const View = views[id]
  return <View {...props} />
}
