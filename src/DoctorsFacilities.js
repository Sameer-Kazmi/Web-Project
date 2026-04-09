import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
  text: '#0f172a',
}

const cardStyle = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const titleStyle = { textAlign: 'left', fontSize: '24px', margin: '8px 0px 12px 0px', color: theme.blueDark }
const pStyle = { margin: '8px 0px', textAlign: 'left', fontSize: '16px', color: theme.text }

const btnPrimary = { backgroundColor: theme.blue, color: theme.white, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 8px 6px 0px', fontSize: '16px', width: '220px' }
const btnSecondary = { backgroundColor: theme.white, color: theme.blue, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 8px 6px 0px', fontSize: '16px', width: '220px' }
const topRightStyle = { textAlign: 'right' }
const btnDashboard = { backgroundColor: theme.white, color: theme.blue, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px 10px 0px', fontSize: '16px', width: '200px' }

const resultCard = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.white, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const h2Style = { fontSize: '20px', margin: '0px 0px 10px 0px', textAlign: 'left', color: theme.blueDark }
const doctorRow = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.white, borderRadius: '10px', padding: '10px', margin: '8px 0px', textAlign: 'left' }

const specialities = ['Cardiology', 'Dermatology', 'Neurology', 'Orthopedics', 'Pediatrics']
const doctorsBySpeciality = {
  Cardiology: [
    { name: 'Doctor 1', yoe: 12, age: 45 },
    { name: 'Doctor 2', yoe: 8, age: 39 },
  ],
  Dermatology: [
    { name: 'Doctor 3', yoe: 10, age: 42 },
    { name: 'Doctor 4', yoe: 6, age: 34 },
  ],
  Neurology: [
    { name: 'Doctor 5', yoe: 14, age: 47 },
    { name: 'Doctor 6', yoe: 9, age: 40 },
  ],
  Orthopedics: [
    { name: 'Doctor 7', yoe: 11, age: 44 },
    { name: 'Doctor 8', yoe: 7, age: 36 },
  ],
  Pediatrics: [
    { name: 'Doctor 9', yoe: 13, age: 46 },
    { name: 'Doctor 10', yoe: 5, age: 33 },
  ],
}

export default function DoctorsFacilities() {
  const [selected, setSelected] = useState('')
  const doctors = selected ? doctorsBySpeciality[selected] || [] : []

  return (
    <div>
      <div style={cardStyle}>
        <div style={topRightStyle}>
          <Link to="/dashboard">
            <button type="button" style={btnDashboard}>
              Go to Dashboard
            </button>
          </Link>
        </div>
        <div style={titleStyle}>Doctors & Facilities</div>
        <p style={pStyle}>Select a speciality to view doctors.</p>

        <div style={{ textAlign: 'left' }}>
          {specialities.map((s) => (
            <button
              key={s}
              type="button"
              style={s === selected ? btnPrimary : btnSecondary}
              onClick={() => setSelected(s)}
              onMouseOver={() => {}}
              onMouseOut={() => {}}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <div style={resultCard}>
          <div style={h2Style}>{selected}</div>
          {doctors.map((d) => (
            <div key={d.name} style={doctorRow}>
              <div style={{ margin: '0px 0px 6px 0px' }}>
                <b>{d.name}</b>
              </div>
              <div style={{ fontSize: '14px', color: theme.blueDark, margin: '0px' }}>
                YOE: {d.yoe} | Age: {d.age}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

