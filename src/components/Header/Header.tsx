import Button from '../Button'
import './Header.scss'
import logo from '@/assets/images/logo.svg'

const Header = () => {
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
        <nav className="header__menu">
          <ul className="header__menu-list">
            <li className="header__menu-item">
              <a href="/" className="header__menu-link">
                About us
              </a>
            </li>
            <li className="header__menu-item">
              <a href="/" className="header__menu-link">
                Services
              </a>
            </li>
            <li className="header__menu-item">
              <a href="/" className="header__menu-link">
                Use Cases
              </a>
            </li>
            <li className="header__menu-item">
              <a href="/" className="header__menu-link">
                Pricing
              </a>
            </li>
            <li className="header__menu-item">
              <a href="/" className="header__menu-link">
                Blog
              </a>
            </li>
          </ul>
        </nav>
        <Button className="header__button button--transparent">
          Request a quote
        </Button>
      </div>
    </header>
  )
}

export default Header
