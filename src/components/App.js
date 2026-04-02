import React from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import Home from "../Pages/Home";
import FlightSearch from "../Pages/FlightSearch";
import FlightBooking from "../Pages/FlightBookings";
import Confirmation from "../Pages/confirmation";
import "../styles/App.css";



function App() {
  return (
    <div>
    <BrowserRouter>
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/flight-search" component={FlightSearch} />
        <Route path="/flight-booking" component={FlightBooking} />
        <Route path="/confirmation" component={Confirmation} />
      </Switch>
    </BrowserRouter>
    </div>
  );
}

export default App;