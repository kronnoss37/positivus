import type { ReactNode } from 'react'
import classNames from 'classnames'

import './Field.scss'

export interface FieldType {
  className?: string
  label: ReactNode
  fieldProps: {
    type?: string
    id: string
    name: string
    placeholder: string
    isRequired: boolean
    isHidden?: boolean
  }
  isTextarea: boolean
}

const Field = ({
  className,
  label,
  fieldProps: {
    type = 'text',
    id,
    name,
    placeholder,
    isRequired,
    isHidden = false,
  },
  isTextarea,
}: FieldType) => {
  return (
    <div className={classNames(className, 'field')}>
      <label
        className={classNames('field__label', {
          'visually-hidden': isHidden,
        })}
        htmlFor={id}
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          className="field__input field__input--textarea"
          id={id}
          name={name}
          placeholder={placeholder}
          required={isRequired}
        />
      ) : (
        <input
          type={type}
          className="field__input"
          id={id}
          name={name}
          placeholder={placeholder}
          required={isRequired}
        />
      )}
    </div>
  )
}

export default Field
