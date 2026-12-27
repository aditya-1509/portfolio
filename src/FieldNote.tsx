import { useState } from 'react'
import { ArrowUpRight, NotebookPen, X } from 'lucide-react'
import { tapHaptic } from './haptics'

export function FieldNote() {
  const [open, setOpen] = useState(false)
  const [instant, setInstant] = useState(false)

  return (
    <div className="note-pocket" data-open={open} data-instant={instant}>
      <button
        className="action action-yellow note-tab"
        type="button"
        aria-expanded={open}
        aria-controls="notebook-field-note"
        onClick={(event) => {
          tapHaptic(event.nativeEvent, 18)
          setInstant(event.detail === 0)
          setOpen(!open)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            event.preventDefault()
            setInstant(true)
            setOpen(false)
          }
        }}
      >
        <NotebookPen size={17} aria-hidden="true" />
        {open ? 'Close field note' : 'Open field note'}
        {open ? <X size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
      </button>
      <aside className="field-note" id="notebook-field-note" aria-labelledby="field-note-title" inert={!open}>
        <h3 id="field-note-title">Who has to make it work?</h3>
        <p>At Ganpati Dhaba, our QR flyers didn’t show measurable conversion. It was a reminder to check what people actually do with an idea once it’s out in the world.</p>
        <p>Now, before I pitch a change, I ask who would have to make it work on a busy day and how we’d know it helped.</p>
      </aside>
    </div>
  )
}
