const initialState = {
  flights: [],
  selectedFlight: null,
  bookingDetails: {
    name: "",
    email: "",
    phone: "",
  },
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_FLIGHTS":
      return {
        ...state,
        flights: action.payload,
      };
    case "SELECT_FLIGHT":
      return {
        ...state,
        selectedFlight: action.payload,
      };
    case "BOOKING_FLIGHT":
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          ...action.payload,
        },
      };
    default:
      return state;
  }
};

export default reducer;
