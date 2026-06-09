import { createContext, useContext } from "react";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  return (
    <AdminContext.Provider value={{}}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);