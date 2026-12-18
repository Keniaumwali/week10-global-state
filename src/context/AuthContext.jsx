import {
  useMemo,
  useState,
  useCallback,
} from "react";

import { useDispatch } from "react-redux";
import { sessionEnded } from "../app/sessionActions";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();

  const login = useCallback((name, email) => {
    if (!name.trim() || !email.trim()) {
      throw new Error("Name and email are required.");
    }

    setUser({
      name: name.trim(),
      email: email.trim(),
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    dispatch(sessionEnded());
  }, [dispatch]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}