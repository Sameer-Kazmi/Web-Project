import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { setPatient } from './patientStore'

// No storage: data should clear on full reload

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
}

const cardStyle = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const titleStyle = { textAlign: 'left', fontSize: '24px', margin: '8px 0px 6px 0px', color: theme.blueDark }
const labelStyle = { textAlign: 'left', margin: '10px 0px 0px 0px', fontSize: '16px', color: theme.blueDark }
const inputStyle = { width: '95%', padding: '8px', margin: '6px 0px 12px 0px', border: '1px solid #9cc3ff', borderRadius: '8px', fontSize: '16px', backgroundColor: theme.white }
const btnStyle = { backgroundColor: theme.blue, color: theme.white, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px', fontSize: '16px', width: '200px' }
const successStyle = { color: theme.blue, fontSize: '14px', textAlign: 'left', margin: '10px 0px 0px 0px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '8px' }

const initialForm = { name: '', phone: '', email: '', patientId: '' }

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function onChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const user = {
      name: String(form.name ?? ''),
      phone: String(form.phone ?? ''),
      email: String(form.email ?? ''),
      patientId: String(form.patientId ?? ''),
    }
    setPatient(user)
    navigate('/dashboard', { state: { user } })
  }

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>Sign Up</div>

      <form onSubmit={onSubmit}>
        <div style={labelStyle}>Name</div>
        <input style={inputStyle} type="text" name="name" value={form.name} onChange={onChange} />

        <div style={labelStyle}>Phone Number</div>
        <input style={inputStyle} type="number" name="phone" value={form.phone} onChange={onChange} />

        <div style={labelStyle}>Email Address</div>
        <input style={inputStyle} type="text" name="email" value={form.email} onChange={onChange} />

        <div style={labelStyle}>Patient ID</div>
        <input style={inputStyle} type="number" name="patientId" value={form.patientId} onChange={onChange} />

        <button style={btnStyle} type="submit">
          Submit
        </button>

        {submitted ? <div style={successStyle}>Saved. Redirecting…</div> : null}
      </form>
    </div>
  )
}

