import React, { useState } from "react";

function Appointments() {
  const [appointmentCount, setAppointmentCount] = useState(3);
  const [status, setStatus] = useState("Open");

  const bookAppointment = () => {
    setAppointmentCount(appointmentCount + 1);
  };

  const toggleStatus = () => {
    setStatus(status === "Open" ? "Closed" : "Open");
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  const statusStyle = {
    color: status === "Open" ? "green" : "red",
    fontWeight: "bold"
  };

  return (
    <div style={cardStyle}>
      <h2>Appointments Page</h2>

      <p><b>Total Booked Appointments:</b> {appointmentCount}</p>
      <p>
        <b>Booking Status:</b> <span style={statusStyle}>{status}</span>
      </p>

      <button onClick={bookAppointment} style={{ marginRight: "10px" }}>
        Book Appointment
      </button>

      <button onClick={toggleStatus}>
        Change Status
      </button>
    </div>
  );
}

export default Appointments;