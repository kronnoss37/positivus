import classNames from 'classnames'

import './Pagination.scss'

interface PaginationProps {
  className?: string
  total: number
  activeIndex: number
  changeActiveIndex: (index: number) => void
}

const Pagination = ({
  className,
  total,
  activeIndex,
  changeActiveIndex,
}: PaginationProps) => {
  return (
    <div className={classNames(className, 'pagination')}>
      <ul className="pagination__list">
        {Array(total)
          .fill(null)
          .map((_item, index) => (
            <li key={index} className="pagination__item">
              <button
                className={classNames('pagination__button', {
                  'is-active': index === activeIndex,
                })}
                type="button"
                onClick={() => changeActiveIndex(index)}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.0099 2.05941L14 0L11.9604 7.0099L14 14L7.0099 11.9604L0 14L2.05941 7.0099L0 0L7.0099 2.05941Z"
                    // fill="white"
                  />
                </svg>
              </button>
            </li>
          ))}
      </ul>
    </div>
  )
}

export default Pagination
