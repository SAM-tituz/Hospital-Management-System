import type { User } from "@config/core";
import { getFileLink } from "@utils/helpers";

import type React from "react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: User;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  const [currentUser, setCurrentUser] = useState(user);
  const setUser = useCallback((user: User) => {
    setCurrentUser({
      ...user,
      profile: getFileLink(user.profile),
    });
  }, []);
  useEffect(() => {
    if (user?.email) {
      setCurrentUser(user);
    }
  }, [user]);
  return <AuthContext.Provider value={{ user: currentUser, setUser }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
}
