import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const u = sessionStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch (error) {
      console.error("Error parsing stored user:", error);
      return null;
    }
  });
  
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state on app start
  useEffect(() => {
    const initializeAuth = async () => {
      const token = sessionStorage.getItem("jwt_token");
      
      if (token) {
        try {
          // Verify token and get user data
          const userData = await API.get("/users/me");
          setUser(userData.data);
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Token validation failed:", error);
          // Token is invalid, clear storage
          sessionStorage.removeItem("jwt_token");
          sessionStorage.removeItem("user");
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Update storage when user changes
  useEffect(() => {
    if (user) {
      sessionStorage.setItem("user", JSON.stringify(user));
      setIsAuthenticated(true);
    } else {
      sessionStorage.removeItem("user");
      setIsAuthenticated(false);
    }
  }, [user]);

  const login = async (username, password) => {
    try {
      setLoading(true);
      const res = await API.post("/auth/login", { username, password });
      const { token, user: userData } = res.data;
      
      // Store token
      sessionStorage.setItem("jwt_token", token);
      
      // If user data is not in response, fetch it
      if (userData) {
        setUser(userData);
      } else {
        const meResponse = await API.get("/users/me");
        setUser(meResponse.data);
      }
      
      return res.data;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setLoading(true);
    try {
      // Optional: Call logout endpoint if you have one
      // await API.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      sessionStorage.removeItem("jwt_token");
      sessionStorage.removeItem("user");
      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);
    }
  };

  const register = async (payload) => {
    try {
      setLoading(true);
      const res = await API.post("/auth/register", payload);
      const { token, user: userData } = res.data;
      
      // Store token
      sessionStorage.setItem("jwt_token", token);
      
      // If user data is not in response, fetch it
      if (userData) {
        setUser(userData);
      } else {
        const meResponse = await API.get("/users/me");
        setUser(meResponse.data);
      }
      
      return res.data;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateUser = (updatedUserData) => {
    setUser(prevUser => ({
      ...prevUser,
      ...updatedUserData
    }));
  };

  const hasRole = (role) => {
    return user?.roles?.includes(role) || false;
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    register,
    updateUser,
    hasRole // Helper function to check roles
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}