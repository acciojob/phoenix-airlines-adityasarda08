export const setflights = (flights) => {
  return {
    type: "SET_FLIGHTS",
    payload: flights,
  };
};

export const selectFlight = (flight) => {
  return {
    type: "SELECT_FLIGHT",
    payload: flight,
  };
};

export const bookFlight = (details) => {
  return {
    type: "BOOKING_FLIGHT",
    payload: details,
  };
};