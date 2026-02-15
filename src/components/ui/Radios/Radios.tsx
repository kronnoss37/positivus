import type { ChangeEvent } from 'react'
import classNames from 'classnames'
import Radio from '@/components/ui/Radio'

import './Radios.scss'

export type RadioOption = {
  value: string
  label: string
}

interface RadiosProps {
  className?: string
  options: RadioOption[]
  name: string
  checkedValue: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

const Radios = ({
  className,
  options,
  name,
  checkedValue,
  onChange,
}: RadiosProps) => {
  return (
    // fieldset???
    <div className={classNames(className, 'radios')}>
      {options.map(({ value, label }) => (
        <Radio
          key={value}
          name={name}
          value={value}
          label={label}
          checked={value === checkedValue}
          onChange={onChange}
        />
      ))}
    </div>
  )
}

export default Radios
