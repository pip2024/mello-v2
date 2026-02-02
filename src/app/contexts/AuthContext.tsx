import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import credentialsData from '@/data/credentials.json';

export type UserType = 'employee' | 'company';

export interface User {
  id: string;
  email: string;
  name: string;
  type: UserType;
  companyName?: string;
  employeeCount?: number;
}

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password: string, type: UserType) => Promise<boolean>;
  signUp: (email: string, password: string, name: string, type: UserType, companyName?: string) => Promise<boolean>;
  signOut: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('mentalHealthUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const signIn = async (email: string, password: string, type: UserType): Promise<boolean> => {
    // Check credentials file first
    const credUser = credentialsData.users.find(
      (u) => u.email === email && u.password === password && u.type === type
    );

    if (credUser) {
      const userSession = {
        id: credUser.id,
        email: credUser.email,
        name: credUser.name,
        type: credUser.type as UserType,
        companyName: 'companyName' in credUser ? credUser.companyName : undefined,
        employeeCount: 'employeeCount' in credUser ? credUser.employeeCount : undefined,
      };
      setUser(userSession);
      localStorage.setItem('mentalHealthUser', JSON.stringify(userSession));
      return true;
    }

    // Fall back to localStorage for signed-up users
    const users = JSON.parse(localStorage.getItem('mentalHealthUsers') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password && u.type === type);

    if (foundUser) {
      const userSession = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        type: foundUser.type,
        companyName: foundUser.companyName,
        employeeCount: foundUser.employeeCount,
      };
      setUser(userSession);
      localStorage.setItem('mentalHealthUser', JSON.stringify(userSession));
      return true;
    }
    return false;
  };

  const signUp = async (
    email: string,
    password: string,
    name: string,
    type: UserType,
    companyName?: string
  ): Promise<boolean> => {
    // Check if user already exists in credentials file
    if (credentialsData.users.find((u) => u.email === email)) {
      return false;
    }

    // Check if user already exists in localStorage
    const users = JSON.parse(localStorage.getItem('mentalHealthUsers') || '[]');
    if (users.find((u: any) => u.email === email)) {
      return false;
    }

    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      password,
      name,
      type,
      companyName: type === 'company' ? companyName : undefined,
      employeeCount: type === 'company' ? Math.floor(Math.random() * 500) + 50 : undefined,
    };

    users.push(newUser);
    localStorage.setItem('mentalHealthUsers', JSON.stringify(users));
    
    const userSession = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      type: newUser.type,
      companyName: newUser.companyName,
      employeeCount: newUser.employeeCount,
    };
    setUser(userSession);
    localStorage.setItem('mentalHealthUser', JSON.stringify(userSession));
    return true;
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('mentalHealthUser');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
