import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { setflights, selectFlight } from "../redux/action";

const FlightSearch = (props) => {
  const [tripType, setTripType] = useState("oneway");
  const dispatch = useDispatch();
  const flights = useSelector((state) => state.flights);

  const handleSearch = () => {
    const data = [
      { id: 1, source: "Delhi", destination: "Mumbai", price: 5000 },
      { id: 2, source: "Pune", destination: "Bangalore", price: 4000 }
    ];
    dispatch(setflights(data));
  };

  return (
    <div>
      <Navbar />

      <div className="container">
        {/* Radio Buttons */}
        <div className="radio-group">
          <label>
            <input
              type="radio"
              checked={tripType === "oneway"}
              onChange={() => setTripType("oneway")}
            />
            One Way
          </label>

          <label>
            <input
              type="radio"
              checked={tripType === "round"}
              onChange={() => setTripType("round")}
            />
            Round Trip
          </label>
        </div>

        {/* Inputs */}
        <div className="form-group">
          <input placeholder="Source City" />
        </div>

        <div className="form-group">
          <input placeholder="Destination City" />
        </div>

        <div className="form-group">
          <input type="date" className="date-field" />
        </div>

        <button className="primary-btn" onClick={handleSearch}>
          SEARCH FLIGHT
        </button>

        {/* Results */}
        {flights.map((f) => (
          <div className="flight-card" key={f.id}>
            <div>
              <p>{f.source} → {f.destination}</p>
              <p>₹{f.price}</p>
            </div>

            <button
              className="book-flight filled-btn"
              onClick={() => {
                dispatch(selectFlight(f));
                props.history.push("/flight-booking");
              }}
            >
              BOOK
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightSearch;