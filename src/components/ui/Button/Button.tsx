import type { ButtonHTMLAttributes, ReactNode } from 'react'
import classNames from 'classnames'
import './Button.scss'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

const Button = ({
  children,
  className = '',
  type = 'button',
  ...restProps
}: ButtonProps) => {
  return (
    <button
      className={classNames(className, 'button')}
      type={type}
      {...restProps}
    >
      {children}
    </button>
  )
}

export default Button
