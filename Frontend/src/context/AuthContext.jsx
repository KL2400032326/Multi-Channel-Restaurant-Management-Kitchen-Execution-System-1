import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext();

const getInitialUser = () => {
  try {
    const storedUser = localStorage.getItem('restaurant_user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);
  const [token, setToken] = useState(() => localStorage.getItem('restaurant_token') || '');

  useEffect(() => {
    if (user) {
      localStorage.setItem('restaurant_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('restaurant_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('restaurant_token', token);
    } else {
      localStorage.removeItem('restaurant_token');
    }
  }, [token]);

  const login = ({ user: loggedInUser, token: jwtToken }) => {
    setUser(loggedInUser);
    setToken(jwtToken);
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('restaurant_token');
    localStorage.removeItem('restaurant_user');
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
      setUser,
    }),
    [user, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
