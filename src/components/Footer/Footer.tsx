import type { ReactNode } from 'react'
import LogoLight from '@/assets/images/logo-light.svg'
import Field, { type FieldType } from '@/components/Field'
import Button from '@/components/Button'

import './Footer.scss'

type MenuItem = {
  id: number
  label: string
  href: string
}

type SocialItem = {
  id: number
  href: string
  svg: ReactNode
}

const Footer = () => {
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

  const socialItems: SocialItem[] = [
    {
      id: 1,
      href: '/',
      svg: (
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
      ),
    },
    {
      id: 2,
      href: '/',
      svg: (
        <svg
          width="800px"
          height="800px"
          viewBox="-5 0 20 20"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          // xmlns:xlink="http://www.w3.org/1999/xlink"
        >
          <g
            id="Page-1"
            stroke="none"
            strokeWidth="1"
            // fill="none"
            fillRule="evenodd"
          >
            <g
              id="Dribbble-Light-Preview"
              transform="translate(-385.000000, -7399.000000)"
              // fill="#000000"
            >
              <g id="icons" transform="translate(56.000000, 160.000000)">
                <path
                  d="M335.821282,7259 L335.821282,7250 L338.553693,7250 L339,7246 L335.821282,7246 L335.821282,7244.052 C335.821282,7243.022 335.847593,7242 337.286884,7242 L338.744689,7242 L338.744689,7239.14 C338.744689,7239.097 337.492497,7239 336.225687,7239 C333.580004,7239 331.923407,7240.657 331.923407,7243.7 L331.923407,7246 L329,7246 L329,7250 L331.923407,7250 L331.923407,7259 L335.821282,7259 Z"
                  id="facebook-[#176]"
                ></path>
              </g>
            </g>
          </g>
        </svg>
      ),
    },
    {
      id: 3,
      href: '/',
      svg: (
        <svg
          width="18"
          height="15"
          viewBox="0 0 18 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.8203 3.55009C16.5097 3.03309 17.1301 2.41268 17.6126 1.68888C16.9922 1.96461 16.2684 2.17142 15.5446 2.24035C16.3029 1.79228 16.8543 1.10294 17.1301 0.241268C16.4407 0.654871 15.648 0.965074 14.8552 1.13741C14.1659 0.413603 13.2353 0 12.2013 0C10.2022 0 8.58226 1.61994 8.58226 3.61903C8.58226 3.89476 8.61673 4.1705 8.68566 4.44623C5.68704 4.2739 2.99862 2.82629 1.20634 0.654871C0.89614 1.17188 0.723805 1.79228 0.723805 2.48162C0.723805 3.72243 1.34421 4.82537 2.34375 5.48024C1.75781 5.44577 1.17188 5.3079 0.689338 5.03217V5.06664C0.689338 6.82445 1.93015 8.27206 3.58456 8.61673C3.30882 8.68566 2.96415 8.7546 2.65395 8.7546C2.41268 8.7546 2.20588 8.72013 1.96461 8.68566C2.41268 10.1333 3.75689 11.1673 5.34237 11.2017C4.10156 12.1668 2.55055 12.7528 0.861673 12.7528C0.551471 12.7528 0.275735 12.7183 0 12.6838C1.58548 13.7178 3.48116 14.3038 5.54917 14.3038C12.2013 14.3038 15.8203 8.82353 15.8203 4.03263C15.8203 3.86029 15.8203 3.72243 15.8203 3.55009Z"
            // fill="black"
          />
        </svg>
      ),
    },
  ]

  const emailField: FieldType = {
    label: 'Email',
    fieldProps: {
      type: 'email',
      id: 'subscribe-email',
      name: 'email',
      placeholder: 'Email',
      isRequired: true,
      isHidden: true,
    },
    isTextarea: false,
  }

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__navigation">
          <a href="/" className="footer__logo">
            <img
              src={LogoLight}
              alt="Positivus Logo"
              className="footer__image"
              width={180}
              height={29}
            />
          </a>
          <nav className="footer__menu">
            <ul className="footer__menu-list">
              {menuItems.map(({ id, href, label }) => (
                <li key={id} className="footer__menu-item">
                  <a href={href} className="footer__menu-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer__socials">
            <ul className="footer__socials-list">
              {socialItems.map(({ id, href, svg }) => (
                <li key={id} className="footer__socials-item">
                  <a href={href} className="footer__socials-link">
                    {svg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__body">
          <div className="footer__info">
            <h4 className="footer__info-title title-bg">Contact us:</h4>
            <address className="footer__info-body">
              <p>
                Email:{' '}
                <a href="mailto:info@positivus.com">info@positivus.com</a>
              </p>
              <p>
                Phone: <a href="tel:5555678901">555-567-8901</a>
              </p>
              <p>
                Address: 1234 Main St
                <br />
                Moonstone City, Stardust State 12345
              </p>
            </address>
          </div>
          <form className="footer__form">
            <Field
              className="footer__form-field field--large-padding field--dark"
              {...emailField}
            />
            <Button
              className="footer__form-button button--accent"
              type="submit"
            >
              Subscribe to news
            </Button>
          </form>
        </div>
        <div className="footer__extra">
          <div className="footer__copyright">
            © <time dateTime="2023">2023</time> Positivus. All Rights Reserved.
          </div>
          <a href="/" className="footer__privacy-policy-link">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
