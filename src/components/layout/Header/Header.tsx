import { useRef } from 'react'
import Button from '@/components/ui/Button'
import menuItems from '@/constants/menuItems'
import MobileOverlay from '@/components/layout/MobileOverlay'

import './Header.scss'
import logo from '@/assets/images/logo.svg'

const Header = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  const openModal = () => {
    dialogRef.current?.showModal()
  }

  return (
    <header className="header">
      <div className="header__inner container">
        <a href="/" className="header__logo">
          <img
            src={logo}
            alt="Positivus Logo"
            className="header__image"
            width={220}
            height={36}
          />
        </a>
        <nav className="header__menu hidden-mobile">
          <ul className="header__menu-list">
            {menuItems.map(({ label, href, id }) => (
              <li className="header__menu-item" key={id}>
                <a href={href} className="header__menu-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Button className="header__button button--transparent hidden-mobile">
          Request a quote
        </Button>
        <button
          className="header__burger-button visible-mobile"
          type="button"
          onClick={openModal}
        >
          <span className="visually-hidden">Open navigation menu</span>
        </button>
      </div>

      <MobileOverlay dialogRef={dialogRef} />
    </header>
  )
}

export default Header
