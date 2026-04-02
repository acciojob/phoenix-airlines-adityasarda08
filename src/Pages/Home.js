import React from "react";
import Navbar from "../components/Navbar";

const Home = (props) => {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Welcome to Flight Booking App</h1>

        <button
          className="primary-btn"
          onClick={() => props.history.push("/flight-search")}
        >
          SEARCH FLIGHTS HERE
        </button>
      </div>
    </div>
  );
};

export default Home;