import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { clearPatient, getPatient } from './patientStore'

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
  text: '#0f172a',
}

const card = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.white, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const cardSoft = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const title = { textAlign: 'left', fontSize: '24px', margin: '8px 0px 12px 0px', color: theme.blueDark }
const row = { margin: '8px 0px', textAlign: 'left', color: theme.text, fontSize: '16px' }
const linkStyle = { color: theme.blue, fontSize: '16px', textDecoration: 'none' }
const btnSecondary = { backgroundColor: theme.white, color: theme.blue, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px', fontSize: '16px', width: '200px' }
const errorBox = { color: '#b91c1c', fontSize: '14px', textAlign: 'left', margin: '10px 0px', backgroundColor: '#fff5f5', border: '1px solid #fecaca', borderRadius: '10px', padding: '8px' }

export default function Dashboard() {
  const location = useLocation()
  const navigate = useNavigate()
  const [user] = useState(null)
  const [memoryUser, setMemoryUser] = useState(getPatient())
  const navUser = location.state?.user || null

  useEffect(() => {
    if (navUser) setMemoryUser(navUser)
  }, [navUser])

  function logout() {
    clearPatient()
    navigate('/', { replace: true })
  }

  const activeUser = navUser || memoryUser || user

  if (!activeUser) {
    return (
      <div style={card}>
        <div style={title}>Dashboard</div>
        <div style={errorBox}>No user data found. Please fill patient details in Signup.</div>
        <Link to="/signup" style={linkStyle}>
          Go to Signup
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div style={card}>
        <div style={title}>Dashboard</div>
        <p style={row}>
          <b>Name:</b> {activeUser.name}
        </p>
        <p style={row}>
          <b>Phone:</b> {activeUser.phone}
        </p>
        <p style={row}>
          <b>Email:</b> {activeUser.email}
        </p>
        <p style={row}>
          <b>Patient ID:</b> {activeUser.patientId}
        </p>
        <button style={btnSecondary} type="button" onClick={logout}>
          Logout
        </button>
      </div>

      <div style={cardSoft}>
        <div style={{ fontSize: '20px', margin: '0px 0px 10px 0px', textAlign: 'left', color: theme.blueDark }}>
          Navigation
        </div>
        <div style={{ margin: '6px 0px' }}>
          <Link to="/appointment" style={linkStyle}>
            Book Appointment
          </Link>
        </div>
        <div style={{ margin: '6px 0px' }}>
          <Link to="/doctors" style={linkStyle}>
            Doctors & Facilities
          </Link>
        </div>
        <div style={{ margin: '6px 0px' }}>
          <Link to="/rooms" style={linkStyle}>
            Room Information
          </Link>
        </div>
        <div style={{ margin: '6px 0px' }}>
          <Link to="/symptoms" style={linkStyle}>
            Symptom Checker
          </Link>
        </div>
      </div>
    </div>
  )
}

