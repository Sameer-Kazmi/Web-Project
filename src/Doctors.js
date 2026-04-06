import React from "react";

function Doctors() {
  const doctors = [
    { id: 1, name: "Dr. Anitha Rao", specialization: "Cardiology" },
    { id: 2, name: "Dr. K. Raman", specialization: "Orthopaedics" },
    { id: 3, name: "Dr. Meera Joseph", specialization: "Dermatology" }
  ];

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  return (
    <div style={cardStyle}>
      <h2>Doctors Page</h2>

      {doctors.map((doctor) => (
        <div key={doctor.id} style={{ marginBottom: "10px" }}>
          <p><b>Name:</b> {doctor.name}</p>
          <p><b>Specialization:</b> {doctor.specialization}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Doctors;