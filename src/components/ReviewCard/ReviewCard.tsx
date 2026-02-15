import type { ReactNode } from 'react'
import './ReviewCard.scss'

export interface ReviewCardProps {
  id: number
  quote: ReactNode
  fullname: ReactNode
  company: ReactNode
}

const ReviewCard = ({ quote, fullname, company }: ReviewCardProps) => {
  return (
    <blockquote className="review-card">
      <div className="review-card__body">
        <p>{`"${quote}"`}</p>
      </div>
      <div className="review-card__info">
        <cite className="review-card__fullname">{fullname}</cite>
        <cite className="review-card__company">{company}</cite>
      </div>
    </blockquote>
  )
}

export default ReviewCard
