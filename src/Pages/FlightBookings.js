import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useDispatch } from "react-redux";
import { bookFlight } from "../redux/action";

const FlightBooking = (props) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const dispatch = useDispatch();

  const handleSubmit = () => {
    dispatch(bookFlight(form));
    props.history.push("/confirmation");
  };

  return (
    <div>
      <Navbar />

      <div className="container">
        <h2>Booking Confirmation</h2>

        <div className="form-group">
          <input placeholder="First Name" />
        </div>

        <div className="form-group">
          <input placeholder="Last Name" />
        </div>

        <div className="form-group">
          <input placeholder="Email ID" />
        </div>

        <div className="form-group">
          <input placeholder="Mobile Number" />
        </div>

        <button className="filled-btn" onClick={handleSubmit}>
          CONFIRM BOOKING
        </button>
      </div>
    </div>
  );
};

export default FlightBooking;