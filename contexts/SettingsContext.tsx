import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsContextType {
  isDarkTheme: boolean;
  toggleTheme: () => void;
  language: 'en' | 'az';
  toggleLanguage: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [language, setLanguage] = useState<'en' | 'az'>('az');

  useEffect(() => {
    const loadSettings = async () => {
      const theme = await AsyncStorage.getItem('theme');
      const lang = await AsyncStorage.getItem('language');
      if (theme) setIsDarkTheme(theme === 'dark');
      if (lang) setLanguage(lang as 'en' | 'az');
    };
    loadSettings();
  }, []);

  const toggleTheme = async () => {
    setIsDarkTheme(prev => {
      const newTheme = !prev;
      AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
      return newTheme;
    });
  };

  const toggleLanguage = async () => {
    setLanguage(prev => {
      const newLang = prev === 'en' ? 'az' : 'en';
      AsyncStorage.setItem('language', newLang);
      return newLang;
    });
  };

  return (
    <SettingsContext.Provider value={{ isDarkTheme, toggleTheme, language, toggleLanguage }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
