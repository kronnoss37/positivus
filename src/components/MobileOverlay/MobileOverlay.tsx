import React from 'react'
import menuItems from '@/constants/menuItems'

import './MobileOverlay.scss'

type mobileOverlayType = {
  dialogRef: React.RefObject<HTMLDialogElement | null>
}

const MobileOverlay = ({ dialogRef }: mobileOverlayType) => {
  return (
    <dialog
      ref={dialogRef}
      className="mobile-overlay visible-mobile"
      id="mobileOverlay"
    >
      <form className="mobile-overlay__close-button-wrapper" method="dialog">
        <button
          className="mobile-overlay__close-button cross-button"
          type="submit"
        >
          <span className="visually-hidden">Close navigation menu</span>
        </button>
      </form>
      <div className="mobile-overlay__body">
        <ul className="mobile-overlay__list">
          {menuItems.map(({ id, href, label }) => (
            <li key={id} className="mobile-overlay__item">
              <a href={href} className="mobile-overlay__link">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}

export default MobileOverlay
