import type { ChangeEvent } from 'react'

import './Radio.scss'

interface RadioProps {
  name: string
  value: string
  label: string
  checked: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

const Radio = ({ name, value, label, checked, onChange }: RadioProps) => {
  return (
    <label className="radio">
      <input
        type="radio"
        className="radio__input visually-hidden"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span className="radio__emulator"></span>
      <span className="radio__label">{label}</span>
    </label>
  )
}

export default Radio
