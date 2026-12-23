import { copy, Icon } from '../components/ui'
import { contact } from '../content'

export function Contact() {
  return (
    <section id="contact" className="band bg-ink text-paper">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[7fr_5fr]">
        <div>
          <h2 className="max-w-[14ch] text-[clamp(34px,5vw,64px)]">{contact.title}</h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-normal text-paper/80">{contact.text}</p>
        </div>
        <div className="grid gap-3 sm:justify-start lg:justify-end">
          <a href={contact.href} target="_blank" rel="noreferrer" className="btn btn-main on-ink">{contact.label}<Icon name="arrow" size={20} className="icon-arrow" /></a>
          <button type="button" className="btn on-ink border-paper" onClick={() => void copy(contact.starter, contact.copied)}><Icon name="file" size={20} />{contact.copyLabel}</button>
        </div>
      </div>
    </section>
  )
}
