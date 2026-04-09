import React from 'react'
import { Link } from 'react-router-dom'

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
  text: '#0f172a',
}

const hospitalProfile = {
  name: 'CityCare Multispeciality Hospital',
  about:
    'CityCare provides patient-first care with experienced doctors, modern diagnostics, and 24/7 emergency support.',
  facilities: [
    '24/7 Emergency & Trauma Care',
    'Pharmacy & Laboratory Services',
    'Radiology (X-Ray, CT, MRI)',
    'ICU / NICU',
    'Ambulance Service',
    'Cashless Insurance Support',
  ],
  contact: {
    phone: '+91 98765 43210',
    email: 'helpdesk@citycare.in',
    address: '12, Health Avenue, T. Nagar, Chennai - 600017',
  },
  branches: ['Central District (Main)', 'North Side Clinic', 'Lakeside Specialty Center'],
}

const h1Style = { fontSize: '32px', margin: '12px 0px', textAlign: 'center', color: theme.blueDark }
const subtleStyle = { color: theme.blue, fontSize: '14px', fontStyle: 'italic', textAlign: 'center', margin: '6px 0px 12px 0px' }
const topRightStyle = { textAlign: 'right' }
const btnPrimary = { backgroundColor: theme.blue, color: theme.white, border: `1px solid ${theme.blue}`, borderRadius: '10px', padding: '8px 12px', margin: '6px 0px', fontSize: '16px', width: '160px' }

const sectionCard = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const titleBar = { backgroundColor: '#e6f1ff', border: `1px solid ${theme.borderBlue}`, borderRadius: '10px', padding: '10px', margin: '0px 0px 12px 0px', textAlign: 'left' }
const titleText = { color: theme.blueDark, fontSize: '18px', fontStyle: 'normal' }
const itemCard = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.white, borderRadius: '10px', padding: '10px', margin: '8px 0px', textAlign: 'left' }
const pStyle = { margin: '8px 0px', textAlign: 'left', color: theme.text, fontSize: '16px' }
const ulStyle = { margin: '8px 0px', padding: '0px 0px 0px 18px', textAlign: 'left', color: theme.text, fontSize: '16px' }
const liStyle = { margin: '6px 0px' }

function Home() {
  return (
    <div>
      <div style={topRightStyle}>
        <Link to="/signup">
          <button style={btnPrimary} type="button">
            Sign Up
          </button>
        </Link>
      </div>

      <div style={h1Style}>{hospitalProfile.name}</div>
      <div style={subtleStyle}>Patient-first care</div>

      <div style={sectionCard}>
        <div style={titleBar}>
          <span style={titleText}>About</span>
        </div>
        <p style={pStyle}>{hospitalProfile.about}</p>
      </div>

      <div style={sectionCard}>
        <div style={titleBar}>
          <span style={titleText}>Facilities Offered</span>
        </div>
        <div style={itemCard}>
          <ul style={ulStyle}>
            {hospitalProfile.facilities.map((f) => (
              <li key={f} style={liStyle}>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={sectionCard}>
        <div style={titleBar}>
          <span style={titleText}>Contact Details</span>
        </div>
        <div style={itemCard}>
          <p style={pStyle}>
            <b>Phone:</b> {hospitalProfile.contact.phone}
          </p>
          <p style={pStyle}>
            <b>Email:</b> {hospitalProfile.contact.email}
          </p>
          <p style={pStyle}>
            <b>Address:</b> {hospitalProfile.contact.address}
          </p>
        </div>
      </div>

      <div style={sectionCard}>
        <div style={titleBar}>
          <span style={titleText}>Branch Locations</span>
        </div>
        <div style={itemCard}>
          <ul style={ulStyle}>
            {hospitalProfile.branches.map((b) => (
              <li key={b} style={liStyle}>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Home

