// context/UserContext.tsx
"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

type UserContextType = {
  jurorName: string;
  setJurorName: (name: string) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [jurorName, setJurorName] = useState('');

  useEffect(() => {
    const savedName = localStorage.getItem('jurorName');
    if (savedName) setJurorName(savedName);
  }, []);

  const handleSetName = (name: string) => {
    setJurorName(name);
    localStorage.setItem('jurorName', name);
  };

  return (
    <UserContext.Provider value={{ jurorName, setJurorName: handleSetName }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};