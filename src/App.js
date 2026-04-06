import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Doctors from "./Doctors";
import Appointments from "./Appointments";
import Contact from "./Contact";

function App() {
  const pageStyle = {
    fontFamily: "Arial",
    padding: "20px",
    backgroundColor: "#f4f6f7",
    minHeight: "100vh"
  };

  const navStyle = {
    marginBottom: "20px"
  };

  const linkStyle = {
    marginRight: "15px",
    textDecoration: "none",
    color: "#1f618d",
    fontWeight: "bold"
  };

  return (
    <BrowserRouter>
      <div style={pageStyle}>
        <h1>Clinic Appointment Management Portal</h1>

        <div style={navStyle}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/doctors" style={linkStyle}>Doctors</Link>
          <Link to="/appointments" style={linkStyle}>Appointments</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;