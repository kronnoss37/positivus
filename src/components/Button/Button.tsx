import type { ButtonHTMLAttributes, ReactNode } from 'react'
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
    <button className={`button ${className}`} type={type} {...restProps}>
      {children}
    </button>
  )
}

export default Button
