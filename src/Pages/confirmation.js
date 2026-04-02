import React from "react";
import Navbar from "../components/Navbar";

const Confirmation = (props) => {
  return (
    <div>
      <Navbar />

      <div className="container">
        <p>
          Thank you for the Booking. Click the below button to return to home page
        </p>

        <button
          className="primary-btn"
          onClick={() => props.history.push("/")}
        >
          BACK TO HOME
        </button>
      </div>
    </div>
  );
};

export default Confirmation;