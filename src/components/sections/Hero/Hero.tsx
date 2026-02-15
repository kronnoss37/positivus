import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'

import HeroImage from '@/assets/images/hero-img.svg'
import logotypes from '@/assets/images/logotypes'

import './Hero.scss'

type HeroItem = {
  id: number
  src: string
  alt: string
}

const Hero = () => {
  const heroItems: HeroItem[] = [
    {
      id: 1,
      src: logotypes.amazon,
      alt: 'Amazon',
    },
    {
      id: 2,
      src: logotypes.dribble,
      alt: 'Dribble',
    },
    {
      id: 3,
      src: logotypes.hubspot,
      alt: 'HubSpot',
    },
    {
      id: 4,
      src: logotypes.notion,
      alt: 'Notion',
    },
    {
      id: 5,
      src: logotypes.netflix,
      alt: 'Netflix',
    },
    {
      id: 6,
      src: logotypes.zoom,
      alt: 'Zoom',
    },
  ]

  return (
    <Section isHiddenX>
      <div className="hero">
        <div className="hero__main">
          <div className="hero__body">
            <h1 className="hero__title">
              Navigating the digital landscape for success
            </h1>
            <div className="hero__text">
              <p>
                Our digital marketing agency helps businesses grow and succeed
                online through a range of services including SEO, PPC, social
                media marketing, and content creation.
              </p>
            </div>
            <Button className="hero__button">Book a consultation</Button>
          </div>
          <img
            className="hero__image"
            src={HeroImage}
            alt="Positivus illustration"
            width={600}
            height={515}
          />
        </div>
        <div className="hero__logotypes">
          <ul className="hero__logotypes-list">
            {heroItems.map(({ id, src, alt }) => (
              <li className="hero__logotypes-item" key={id}>
                <img
                  className="hero__logotypes-image"
                  src={src}
                  alt={alt}
                  width={130}
                  height={48}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default Hero
