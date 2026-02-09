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
  }
  isTextarea: boolean
}

const Field = ({
  className,
  label,
  fieldProps: { type = 'text', id, name, placeholder, isRequired },
  isTextarea,
}: FieldType) => {
  return (
    <div className={classNames(className, 'field')}>
      <label className="field__label" htmlFor={id}>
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
