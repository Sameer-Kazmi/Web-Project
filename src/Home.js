import React, { useEffect, useState } from "react";

function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage("Welcome to the clinic appointment management portal.");
  }, []);

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  return (
    <div style={cardStyle}>
      <h2>Home Page</h2>
      <p>{message}</p>
      <p>
        This portal helps in viewing doctors, appointments, and clinic contact details.
      </p>
    </div>
  );
}

export default Home;