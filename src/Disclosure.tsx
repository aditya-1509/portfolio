import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { tapHaptic } from './haptics'

interface DisclosureProps {
  id: string
  title: string
  heading?: 'h3' | 'h4'
  summary?: string
  expanded: boolean
  onToggle: () => void
  children: ReactNode
}

export function Disclosure({
  id,
  title,
  heading: Heading = 'h3',
  summary,
  expanded,
  onToggle,
  children,
}: DisclosureProps) {
  return (
    <div className="disclosure" data-expanded={expanded}>
      <Heading className="disclosure-heading">
        <button
          type="button"
          className="disclosure-toggle"
          aria-expanded={expanded}
          aria-controls={id}
          aria-labelledby={id + '-title'}
          aria-describedby={summary ? id + '-summary' : undefined}
          onClick={(event) => {
            tapHaptic(event.nativeEvent)
            onToggle()
          }}
        >
          <span className="disclosure-label">
            <span id={id + '-title'} className="disclosure-title">{title}</span>
            {summary && <span className="disclosure-summary" id={id + '-summary'}>{summary}</span>}
          </span>
          <ChevronDown className="disclosure-chevron" size={20} aria-hidden="true" />
        </button>
      </Heading>
      <div className="disclosure-panel" id={id} inert={!expanded}>
        <div className="disclosure-clip"><div className="disclosure-copy">{children}</div></div>
      </div>
    </div>
  )
}
