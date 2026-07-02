import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {

 const [user, setUser] = useState({
  token: localStorage.getItem("token"),
  role: localStorage.getItem("role"),
  username: localStorage.getItem("username"),
  employeeId: localStorage.getItem("employeeId"),
});
 const login = (
  token,
  role,
  username,
  employeeId
) => {

   localStorage.setItem("token", token);
localStorage.setItem("role", role);
localStorage.setItem("username", username);
localStorage.setItem("employeeId", employeeId);

setUser({
  token,
  role,
  username,
  employeeId,
});

}
  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("employeeId");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

   setUser({
  token: null,
  role: null,
  username: null,
  employeeId: null,
});

  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;