import React, { useState } from "react";
import axios from "axios";
import "./GoodMorningPage.css";

function GoodMorningPage() {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phoneNumber || !emailAddress) {
      setMessage("⚠️ Please fill in all fields.");
      return;
    }

    try {
  
      const response = await axios.post("http://localhost:3000/api/users", {
        name,
        phoneNumber,
        emailAddress,
      });

      setMessage(`🌞 Good Morning, ${name}! Saved successfully. ID: ${response.data.id}`);

      setName("");
      setPhoneNumber("");
      setEmailAddress("");
    } catch (error) {
      console.error(error);
      setMessage("❌ Error saving data. Please try again.");
    }
  };

  return (
    <div className="main_container">
        {message && <p className="message">{message}</p>}
      <div className="box">
        <h1>🌞 Good Morning!</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Enter your Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <input
            type="email"
            placeholder="Enter your Email Address"
            value={emailAddress}
            onChange={(e) => setEmailAddress(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    
    </div>
  );
}

export default GoodMorningPage;
