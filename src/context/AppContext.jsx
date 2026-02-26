import { createContext } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const appName = "Parking Lot Management System";
  return (
    <AppContext.Provider value={{ appName }}>
      {children}
    </AppContext.Provider>
  );
}