import { useState } from 'react'
import Section from '@/components/ui/Section'
import ReviewCard, {
  type ReviewCardProps as ReviewCardType,
} from '@/components/sections/ReviewCard'
import Pagination from '@/components/ui/Pagination'

import './Reviews.scss'

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  const reviewItems: ReviewCardType[] = [
    {
      id: 1,
      quote:
        'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      fullname: 'John Smith',
      company: 'Marketing Director at XYZ Corp',
    },
    {
      id: 2,
      quote:
        'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      fullname: 'John Smith',
      company: 'Marketing Director at XYZ Corp',
    },
    {
      id: 3,
      quote:
        'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      fullname: 'John Smith',
      company: 'Marketing Director at XYZ Corp',
    },
    {
      id: 4,
      quote:
        'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      fullname: 'John Smith',
      company: 'Marketing Director at XYZ Corp',
    },
    {
      id: 5,
      quote:
        'We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.',
      fullname: 'John Smith',
      company: 'Marketing Director at XYZ Corp',
    },
  ]

  const reviewsData = {
    title: 'Testimonials',
    description:
      'Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services',
  }

  return (
    <Section {...reviewsData}>
      <div className="reviews">
        <div className="reviews__slider">
          <ul className="reviews__slider-list">
            {reviewItems.map((reviewItem) => (
              <li key={reviewItem.id} className="reviews__slider-item">
                <ReviewCard {...reviewItem} />
              </li>
            ))}
          </ul>
        </div>

        <div className="reviews__actions">
          <button className="reviews__arrow-button" disabled>
            <svg
              width="23"
              height="23"
              viewBox="0 0 23 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21.5 12.5459C22.3284 12.5459 23 11.8743 23 11.0459C23 10.2175 22.3284 9.5459 21.5 9.5459L21.5 12.5459ZM0.439341 9.98524C-0.146446 10.571 -0.146446 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0667 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56062C12.6924 1.97483 12.6924 1.02508 12.1066 0.439296C11.5208 -0.146491 10.5711 -0.146491 9.98528 0.439296L0.439341 9.98524ZM21.5 9.5459L1.5 9.5459L1.5 12.5459L21.5 12.5459L21.5 9.5459Z"
                // fill="white"
                // fillOpacity="0.3"
              />
            </svg>
          </button>

          <Pagination
            className="reviews__pagination"
            total={reviewItems.length}
            activeIndex={activeIndex}
            changeActiveIndex={setActiveIndex}
          />

          <button className="reviews__arrow-button">
            <svg
              width="23"
              height="23"
              viewBox="0 0 23 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.5 9.5459C0.671573 9.5459 1.44847e-07 10.2175 0 11.0459C-1.44847e-07 11.8743 0.671573 12.5459 1.5 12.5459L1.5 9.5459ZM22.5607 12.1066C23.1464 11.5208 23.1464 10.571 22.5607 9.98524L13.0147 0.439299C12.4289 -0.146488 11.4792 -0.146488 10.8934 0.439298C10.3076 1.02509 10.3076 1.97483 10.8934 2.56062L19.3787 11.0459L10.8934 19.5312C10.3076 20.117 10.3076 21.0667 10.8934 21.6525C11.4792 22.2383 12.4289 22.2383 13.0147 21.6525L22.5607 12.1066ZM1.5 12.5459L21.5 12.5459L21.5 9.5459L1.5 9.5459L1.5 12.5459Z"
                // fill="white"
              />
            </svg>
          </button>
        </div>
      </div>
    </Section>
  )
}

export default Reviews
