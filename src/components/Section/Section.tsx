import type { ReactNode } from 'react'
import classNames from 'classnames'

import './Section.scss'

interface SectionProps {
  title?: ReactNode
  description?: ReactNode
  children: ReactNode
  isHiddenX?: boolean
}

const Section = ({
  title,
  description,
  children,
  isHiddenX = false,
}: SectionProps) => {
  const hasHeader = title || description

  return (
    <section className="section">
      <div
        className={classNames('section__inner', 'container', {
          'section__inner--hidden-x': isHiddenX,
        })}
      >
        {hasHeader && (
          <header className="section__header">
            <h2 className="section__title title-bg">{title}</h2>
            <div className="section__description">
              <p>{description}</p>
            </div>
          </header>
        )}
        <div className="section__body">{children}</div>
      </div>
    </section>
  )
}

export default Section
