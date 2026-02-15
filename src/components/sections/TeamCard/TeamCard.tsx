import './TeamCard.scss'

export interface TeamCardProps {
  id: number
  header: {
    imageSrc: string
    fullname: string
    post: string
    linkedinLink: string
  }
  description: string
}

const TeamCard = ({ header, description }: TeamCardProps) => {
  const { imageSrc, fullname, post, linkedinLink } = header

  return (
    <article className="team-card">
      <header className="team-card__header">
        <img
          src={imageSrc}
          alt=""
          className="team-card__image"
          width={100}
          height={100}
        />
        <div className="team-card__info">
          <h4 className="team-card__fullname">{fullname}</h4>
          <p className="team-card__post">{post}</p>
        </div>
        <a
          href={linkedinLink}
          className="team-card__link"
          target="_blank"
          rel="noreferrer noopener"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.317757 17H3.81308V5.68438H0.317757V17Z"
              // fill="#B9FF66"
            />
            <path
              d="M0 2.07188C0 3.1875 0.900311 4.09062 2.06542 4.09062C3.17757 4.09062 4.07788 3.1875 4.07788 2.07188C4.07788 0.95625 3.17757 0 2.06542 0C0.900311 0 0 0.95625 0 2.07188Z"
              // fill="#B9FF66"
            />
            <path
              d="M13.4517 17H17V10.7844C17 7.75625 16.3115 5.36562 12.7632 5.36562C11.0685 5.36562 9.90343 6.32188 9.42679 7.225H9.37383V5.68438H6.03738V17H9.53271V11.4219C9.53271 9.93437 9.79751 8.5 11.6511 8.5C13.4517 8.5 13.4517 10.2 13.4517 11.475V17Z"
              // fill="#B9FF66"
            />
          </svg>
        </a>
      </header>
      <div className="team-card__description">
        <p>{description}</p>
      </div>
    </article>
  )
}

export default TeamCard
