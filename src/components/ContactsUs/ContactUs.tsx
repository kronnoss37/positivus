import { useState, type ChangeEvent } from 'react'
import Section from '@/components/Section'
import Button from '@/components/Button'
import Radios, { type RadioOption } from '@/components/Radios'
import Field, { type FieldType } from '@/components/Field'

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
      fieldProps: {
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
      fieldProps: {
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
      fieldProps: {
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
            {fields.map((field) => (
              <Field key={field.fieldProps.id} {...field} />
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
