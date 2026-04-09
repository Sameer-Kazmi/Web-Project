import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Signup from './Signup'
import Dashboard from './Dashboard'
import BookAppointment from './BookAppointment'
import DoctorsFacilities from './DoctorsFacilities'
import RoomInformation from './RoomInformation'
import SymptomChecker from './SymptomChecker'

const theme = {
  blue: '#0b5ed7',
  blueDark: '#0b2a6f',
  white: '#ffffff',
  borderBlue: '#cfe3ff',
  bgPage: '#eef5ff',
  text: '#0f172a',
}

const pageStyle = {
  fontFamily: 'Arial',
  padding: '14px',
  backgroundColor: theme.bgPage,
  minHeight: '100vh',
}

const containerStyle = {
  width: '980px',
  margin: '0px auto',
  textAlign: 'center',
  backgroundColor: theme.white,
  border: `1px solid ${theme.borderBlue}`,
  padding: '16px',
  borderRadius: '12px',
}

const headerStyle = {
  backgroundColor: theme.blue,
  border: `1px solid ${theme.blue}`,
  borderRadius: '12px',
  padding: '12px',
  margin: '0px 0px 12px 0px',
  textAlign: 'center',
  color: theme.white,
}

const titleStyle = { fontSize: '20px', margin: '0px', textAlign: 'center' }

function App() {
  return (
    <BrowserRouter>
      <div style={pageStyle}>
        <div style={containerStyle}>
          <div style={headerStyle}>
            <div style={titleStyle}>Hospital Management Portal</div>
          </div>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/appointment" element={<BookAppointment />} />
            <Route path="/doctors" element={<DoctorsFacilities />} />
            <Route path="/rooms" element={<RoomInformation />} />
            <Route path="/symptoms" element={<SymptomChecker />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

