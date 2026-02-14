import Section from '@/components/Section'
import ServicesCard from '@/components/ServicesCard'
import type { ServicesCardType } from '@/components/ServicesCard'
import Button from '@/components/Button'

import servicesImages from '@/assets/images/services'
import contactImage from '@/assets/images/services-contact-img.svg'
import './Services.scss'

const Services = () => {
  const servicesCards: ServicesCardType[] = [
    {
      id: 1,
      title: {
        lines: ['Search engine', 'optimization'],
      },
      imageSrc: servicesImages.image_1,
    },
    {
      id: 2,
      cardTheme: 'accent',
      title: {
        lines: ['Pay-per-click', 'advertising'],
        theme: 'light',
      },
      imageSrc: servicesImages.image_2,
    },
    {
      id: 3,
      cardTheme: 'dark',
      title: {
        lines: ['Social Media', 'Marketing'],
        theme: 'light',
      },
      linkTheme: 'light',
      imageSrc: servicesImages.image_3,
    },
    {
      id: 4,
      title: {
        lines: ['Email', 'Marketing'],
      },
      imageSrc: servicesImages.image_4,
    },
    {
      id: 5,
      cardTheme: 'accent',
      title: {
        lines: ['Content', 'Creation'],
        theme: 'light',
      },
      imageSrc: servicesImages.image_5,
    },
    {
      id: 6,
      cardTheme: 'dark',
      title: {
        lines: ['Analytics and', 'Tracking'],
      },
      linkTheme: 'light',
      imageSrc: servicesImages.image_6,
    },
  ]

  const ServicesData = {
    title: 'Services',
    description:
      'At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:',
  }

  return (
    <Section {...ServicesData}>
      <div className="services">
        <ul className="services__list">
          {servicesCards.map((servicesCard) => (
            <li className="services__item" key={servicesCard.id}>
              <ServicesCard {...servicesCard} />
            </li>
          ))}
        </ul>
        <div className="services__contact">
          <div className="services__contact-inner">
            <div className="services__contact-body">
              <h3 className="services__contact-title">
                Let’s make things happen
              </h3>
              <div className="services__contact-info">
                <p>
                  Contact us today to learn more about how our digital marketing
                  services can help your business grow and succeed online.
                </p>
              </div>
              <Button className="services__contact-button">
                Get your free proposal
              </Button>
            </div>
            <img
              src={contactImage}
              alt=""
              className="services__contact-image hidden-mobile"
              width={494}
              height={394}
            />
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Services
