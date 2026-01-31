import type { ReactNode } from 'react'

import './Section.scss'

interface SectionProps {
  title?: ReactNode
  description?: ReactNode
  children: ReactNode
}

const Section = ({ title, description, children }: SectionProps) => {
  const hasHeader = title || description

  return (
    <section className="section">
      <div className="section__inner container">
        {hasHeader && (
          <header className="section__header header-bg">
            <h2 className="section__title">{title}</h2>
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
