import { createContext, useState, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // 🔹 Fake Login function
  const login = (email, password) => {
    // Normally API call hota yaha
    setUser(email); 
  };

  // 🔹 Fake Signup function
  const signup = (email, password, name) => {
    // Normally API call hota yaha
    setUser(name || email); 
  };

  // 🔹 Logout function
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook use karne ke liye (optional)
export const useAuth = () => useContext(AuthContext);
