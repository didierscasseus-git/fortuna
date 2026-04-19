import React, { createContext, useContext, useState, ReactNode } from 'react';
import { demoLogin, demoLogout, getDemoSession } from '../services/demoAuth';

interface User {
  uid: string;
  email: string;
  displayName: string;
}

interface Profile extends User {
  onboardingComplete: boolean;
  role: 'admin' | 'member';
  primaryField?: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  loading: boolean;
  login: (username: string, password: string) => Profile;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const getInitialState = () => {
  const session = getDemoSession();
  if (!session) return { user: null, profile: null };
  return {
    user: { uid: session.uid, email: session.email, displayName: session.displayName },
    profile: session as Profile,
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const initial = getInitialState();
  const [user, setUser] = useState<User | null>(initial.user);
  const [profile, setProfile] = useState<Profile | null>(initial.profile);
  const [loading] = useState(false);

  const login = (username: string, password: string) => {
    const session = demoLogin(username, password); // throws on bad creds
    const u = { uid: session.uid, email: session.email, displayName: session.displayName };
    setUser(u);
    const p = session as Profile;
    setProfile(p);
    return p;
  };

  const logout = () => {
    demoLogout();
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, setProfile, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
