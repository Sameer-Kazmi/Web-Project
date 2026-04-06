import React from "react";

function Contact() {
  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  return (
    <div style={cardStyle}>
      <h2>Contact Page</h2>

      <p><b>Clinic Name:</b> Sunrise Health Clinic</p>
      <p><b>Phone:</b> +91 98765 43210</p>
      <p><b>Email:</b> contact@sunriseclinic.com</p>
      <p><b>Working Hours:</b> 9:00 AM - 6:00 PM</p>
    </div>
  );
}

export default Contact;