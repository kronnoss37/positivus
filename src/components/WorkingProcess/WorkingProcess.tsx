import type { ReactNode } from 'react'
import Section from '@/components/Section'

import './WorkingProcess.scss'

type ProcessItem = {
  itemNumber: string
  title: ReactNode
  description: ReactNode
}

const WorkingProcess = () => {
  const processItems: ProcessItem[] = [
    {
      itemNumber: '01',
      title: 'Consultation',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      itemNumber: '02',
      title: 'Research and Strategy Development',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      itemNumber: '03',
      title: 'Implementation',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      itemNumber: '04',
      title: 'Monitoring and Optimization',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      itemNumber: '05',
      title: 'Reporting and Communication',
      description:
        'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      itemNumber: '06',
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
          {processItems.map(({ itemNumber, title, description }) => (
            <li key={itemNumber} className="process__item">
              <details
                className="process__accordion"
                open={itemNumber === '01' ? true : false}
              >
                <summary className="process__accordion-header">
                  <h3 className="process__accordion-title">
                    <span>{itemNumber}</span>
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
