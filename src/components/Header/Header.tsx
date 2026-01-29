import Button from '../Button'
import './Header.scss'
import logo from '@/assets/images/logo.svg'

type MenuItem = {
  id: number
  label: string
  href: string
}

const Header = () => {
  const menuItems: MenuItem[] = [
    {
      id: 1,
      label: 'About us',
      href: '/',
    },
    {
      id: 2,
      label: 'Services',
      href: '/',
    },
    {
      id: 3,
      label: 'Use Cases',
      href: '/',
    },
    {
      id: 4,
      label: 'Pricing',
      href: '/',
    },
    {
      id: 5,
      label: 'Blog',
      href: '/',
    },
  ]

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
            {menuItems.map(({ label, href, id }) => (
              <li className="header__menu-item" key={id}>
                <a href={href} className="header__menu-link">
                  {label}
                </a>
              </li>
            ))}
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
