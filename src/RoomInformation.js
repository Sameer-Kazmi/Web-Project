import React from 'react'
import { Link } from 'react-router-dom'

const theme = {
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgSoft: '#f7fbff',
  text: '#0f172a',
}

const cardStyle = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.bgSoft, borderRadius: '12px', padding: '12px', margin: '12px 0px', textAlign: 'left' }
const titleStyle = { textAlign: 'left', fontSize: '24px', margin: '8px 0px 12px 0px', color: theme.blueDark }
const roomCard = { border: `1px solid ${theme.borderBlue}`, backgroundColor: theme.white, borderRadius: '12px', padding: '12px', margin: '10px 0px', textAlign: 'left' }
const pStyle = { margin: '8px 0px', textAlign: 'left', color: theme.text, fontSize: '16px' }
const topRightStyle = { textAlign: 'right' }
const btnDashboard = { backgroundColor: theme.white, color: '#0b5ed7', border: '1px solid #0b5ed7', borderRadius: '10px', padding: '8px 12px', margin: '6px 0px 10px 0px', fontSize: '16px', width: '200px' }

const rooms = [
  { roomNo: '101', service: 'General Ward (Basic Monitoring)' },
  { roomNo: '202', service: 'ICU (Critical Care)' },
  { roomNo: '305', service: 'Operation Theatre (Procedure Room)' },
  { roomNo: '410', service: 'Maternity Ward (Delivery & Postnatal Care)' },
  { roomNo: '512', service: 'Pediatric Ward (Child Care)' },
]

export default function RoomInformation() {
  return (
    <div style={cardStyle}>
      <div style={topRightStyle}>
        <Link to="/dashboard">
          <button type="button" style={btnDashboard}>
            Go to Dashboard
          </button>
        </Link>
      </div>
      <div style={titleStyle}>Room Information</div>
      {rooms.map((r) => (
        <div key={r.roomNo} style={roomCard}>
          <p style={pStyle}>
            <b>Room:</b> {r.roomNo}
          </p>
          <p style={pStyle}>
            <b>Facility / Procedure:</b> {r.service}
          </p>
        </div>
      ))}
    </div>
  )
}

