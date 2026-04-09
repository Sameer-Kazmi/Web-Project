import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
}

const cardStyle = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const titleStyle = { textAlign: 'left', fontSize: '24px', margin: '8px 0px 12px 0px', color: theme.blueDark }
const labelStyle = { textAlign: 'left', margin: '10px 0px 0px 0px', fontSize: '16px', color: theme.blueDark }
const inputStyle = { width: '95%', padding: '8px', margin: '6px 0px 12px 0px', border: '1px solid #9cc3ff', borderRadius: '8px', fontSize: '16px', backgroundColor: theme.white }
const btnPrimary = { backgroundColor: theme.blue, color: theme.white, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px', fontSize: '16px', width: '220px' }
const topRightStyle = { textAlign: 'right' }
const btnDashboard = { backgroundColor: theme.white, color: theme.blue, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px 10px 0px', fontSize: '16px', width: '200px' }
const errorBox = { color: '#b91c1c', fontSize: '14px', textAlign: 'left', margin: '10px 0px 0px 0px', backgroundColor: '#fff5f5', border: '1px solid #fecaca', borderRadius: '10px', padding: '8px' }
const successBox = { color: theme.blue, fontSize: '14px', textAlign: 'left', margin: '10px 0px 0px 0px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '8px' }

const specialities = ['Cardiology', 'Dermatology', 'Neurology', 'Orthopedics', 'Pediatrics']
const doctorsBySpeciality = {
  Cardiology: ['Doctor 1', 'Doctor 2'],
  Dermatology: ['Doctor 3', 'Doctor 4'],
  Neurology: ['Doctor 5', 'Doctor 6'],
  Orthopedics: ['Doctor 7', 'Doctor 8'],
  Pediatrics: ['Doctor 9', 'Doctor 10'],
}

export default function BookAppointment() {
  const [speciality, setSpeciality] = useState('')
  const [doctorName, setDoctorName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    setDoctorName('')
  }, [speciality])

  const doctors = speciality ? doctorsBySpeciality[speciality] || [] : []
  const isSuccess = message.startsWith('Appointment booked')

  function book(e) {
    e.preventDefault()
    setMessage('')
    if (!speciality || !doctorName || !date || !time) {
      setMessage('Please fill all fields to book an appointment.')
      return
    }
    setMessage(
      `Appointment booked with ${doctorName} (${speciality}) on ${date} at ${time}.`,
    )
  }

  return (
    <div style={cardStyle}>
      <div style={topRightStyle}>
        <Link to="/dashboard">
          <button type="button" style={btnDashboard}>
            Go to Dashboard
          </button>
        </Link>
      </div>
      <div style={titleStyle}>Book Appointment</div>

      <form onSubmit={book}>
        <div style={labelStyle}>Speciality</div>
        <select style={inputStyle} value={speciality} onChange={(e) => setSpeciality(e.target.value)}>
          <option value="">Select Speciality</option>
          {specialities.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div style={labelStyle}>Doctor</div>
        <select
          style={inputStyle}
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
          disabled={!speciality}
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <div style={labelStyle}>Date</div>
        <input
          style={inputStyle}
          type="text"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <div style={labelStyle}>Time</div>
        <input
          style={inputStyle}
          type="text"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button style={btnPrimary} type="submit">
          Confirm Booking
        </button>
      </form>

      {message ? <div style={isSuccess ? successBox : errorBox}>{message}</div> : null}
    </div>
  )
}

