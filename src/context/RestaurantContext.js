import { createContext, useContext, useEffect, useReducer } from "react";
import { initialReservations, initialTables } from "../data/initialData";

const RestaurantContext = createContext(null);
const STORAGE_KEY = "bistro-restaurant-data";

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.error("Could not read saved restaurant data:", error);
  }
  return { reservations: initialReservations, tables: initialTables };
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_RESERVATION": {
      const reservation = action.payload;
      return {
        ...state,
        reservations: [reservation, ...state.reservations],
        tables: state.tables.map((table) =>
          table.id === Number(reservation.tableId)
            ? { ...table, status: "Reserved" }
            : table
        )
      };
    }
    case "DELETE_RESERVATION": {
      const removed = state.reservations.find((item) => item.id === action.payload);
      return {
        ...state,
        reservations: state.reservations.filter((item) => item.id !== action.payload),
        tables: removed
          ? state.tables.map((table) =>
              table.id === Number(removed.tableId)
                ? { ...table, status: "Available" }
                : table
            )
          : state.tables
      };
    }
    case "UPDATE_STATUS":
      return {
        ...state,
        reservations: state.reservations.map((item) =>
          item.id === action.payload.id
            ? { ...item, status: action.payload.status }
            : item
        )
      };
    case "RESET_DEMO":
      return { reservations: [], tables: initialTables };
    default:
      return state;
  }
}

export function RestaurantProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadData);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Could not save restaurant data:", error);
    }
  }, [state]);

  return (
    <RestaurantContext.Provider value={{ ...state, dispatch }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) throw new Error("useRestaurant must be used inside RestaurantProvider");
  return context;
}
