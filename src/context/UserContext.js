import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem('@campus_user');
        if (json) setUser(JSON.parse(json));
      } catch (e) {
        console.warn('Failed to load user', e);
      }
    })();
  }, []);

  const login = async (pseudo) => {
    const u = { pseudo };
    setUser(u);
    try {
      await AsyncStorage.setItem('@campus_user', JSON.stringify(u));
    } catch (e) {
      console.warn('Failed to save user', e);
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      await AsyncStorage.removeItem('@campus_user');
    } catch (e) {
      console.warn('Failed to remove user', e);
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};