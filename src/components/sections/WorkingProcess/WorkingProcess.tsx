import type { ReactNode } from 'react'
import Section from '@/components/ui/Section'

import './WorkingProcess.scss'

type ProcessItem = {
  id: number
  title: ReactNode
  description: ReactNode
}

const WorkingProcess = () => {
  const processItems: ProcessItem[] = [
    {
      id: 1,
      title: 'Consultation',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      id: 2,
      title: 'Research and Strategy Development',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      id: 3,
      title: 'Implementation',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      id: 4,
      title: 'Monitoring and Optimization',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      id: 5,
      title: 'Reporting and Communication',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      id: 6,
      title: 'Continual Improvement',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
  ]

  const ProcessData = {
    title: 'Our Working Process',
    description: `Step-by-Step Guide to Achieving.\nYour Business Goals`,
  }

  return (
    <Section {...ProcessData}>
      <div className="process">
        <ol className="process__list">
          {processItems.map(({ id, title, description }, index) => (
            <li key={id} className="process__item">
              <details className="process__accordion" open={index === 0}>
                <summary className="process__accordion-header">
                  <h3 className="process__accordion-title">
                    <span>{index < 9 ? `0${index + 1}` : index + 1}</span>
                    {title}
                  </h3>
                  <span className="process__accordion-indicator"></span>
                </summary>
                <div className="process__accordion-description">
                  <p>{description}</p>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export default WorkingProcess
