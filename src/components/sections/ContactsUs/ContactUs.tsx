import { useState, type ChangeEvent } from 'react'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Radios, { type RadioOption } from '@/components/ui/Radios'
import Field, { type FieldProps as FieldType } from '@/components/ui/Field'

import './ContactUs.scss'

type RadioValueType = 'message' | 'quote'

const ContactUs = () => {
  const [checkedRadioValue, setCheckedRadioValue] =
    useState<RadioValueType>('message')

  const radioOptions: RadioOption[] = [
    {
      value: 'message',
      label: 'Say Hi',
    },
    {
      value: 'quote',
      label: 'Get a Quote',
    },
  ]

  const fields: FieldType[] = [
    {
      label: 'Name',
      field: {
        type: 'text',
        id: 'name',
        name: 'name',
        placeholder: 'Name',
        isRequired: false,
      },
      isTextarea: false,
    },
    {
      label: 'Email*',
      field: {
        type: 'email',
        id: 'email',
        name: 'email',
        placeholder: 'Email',
        isRequired: true,
      },
      isTextarea: false,
    },
    {
      label: 'Message*',
      field: {
        id: 'message',
        name: 'message',
        placeholder: 'Message',
        isRequired: true,
      },
      isTextarea: true,
    },
  ]

  const handleRadioChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCheckedRadioValue(event.target.value as RadioValueType)
  }

  const contactUsData = {
    title: 'Contact Us',
    description: "Connect with Us: Let's Discuss Your\nDigital Marketing Needs",
  }

  return (
    <Section {...contactUsData}>
      <div className="contact-us">
        <form className="contact-us__form">
          <Radios
            className="contact-us__radios"
            options={radioOptions}
            name="request-type"
            checkedValue={checkedRadioValue}
            onChange={handleRadioChange}
          />
          <div className="contact-us__body">
            {fields.map((fieldItem) => (
              <Field key={fieldItem.field.id} {...fieldItem} />
            ))}
          </div>
          <Button className="contact-us__button" type="submit">
            Send Message
          </Button>
        </form>
      </div>
    </Section>
  )
}

export default ContactUs
