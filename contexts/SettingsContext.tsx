import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type SettingsContextType = {
  isDarkTheme: boolean;
  toggleTheme: () => void;
  language: 'az' | 'en';
  toggleLanguage: () => void;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [language, setLanguage] = useState<'az' | 'en'>('az');

  useEffect(() => {
    const loadSettings = async () => {
      const savedTheme = await AsyncStorage.getItem('theme');
      const savedLang = await AsyncStorage.getItem('language');
      if (savedTheme) setIsDarkTheme(savedTheme === 'dark');
      if (savedLang) setLanguage(savedLang as 'az' | 'en');
    };
    loadSettings();
  }, []);

  const toggleTheme = async () => {
    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);
    await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  const toggleLanguage = async () => {
    const newLang = language === 'az' ? 'en' : 'az';
    setLanguage(newLang);
    await AsyncStorage.setItem('language', newLang);
  };

  return (
    <SettingsContext.Provider value={{ isDarkTheme, toggleTheme, language, toggleLanguage }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings yalnız SettingsProvider içində istifadə edilə bilər');
  return context;
};
