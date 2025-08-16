

// import React, { createContext, useContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// type User = {
//   username: string;
//   password: string;
// };

// type UserContextType = {
//   user: User | null | undefined; // undefined - yüklənmə zamanı
//   login: (username: string, password: string) => Promise<boolean>;
//   register: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
//   logout: () => Promise<void>;
// };

// const UserContext = createContext<UserContextType | undefined>(undefined);

// export const UserProvider = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null | undefined>(undefined); // undefined - yüklənmə zamanı

//   useEffect(() => {
//     const loadUser = async () => {
//       const savedUser = await AsyncStorage.getItem('currentUser');
//       if (savedUser) {
//         setUser(JSON.parse(savedUser));
//       } else {
//         setUser(null);
//       }
//     };
//     loadUser();
//   }, []);

//   const login = async (username: string, password: string) => {
//     const savedUsers = await AsyncStorage.getItem('users');
//     if (!savedUsers) return false;

//     const users: User[] = JSON.parse(savedUsers);
//     const found = users.find(u => u.username === username && u.password === password);
//     if (found) {
//       setUser(found);
//       await AsyncStorage.setItem('currentUser', JSON.stringify(found));
//       return true;
//     }
//     return false;
//   };

//   const register = async (username: string, password: string) => {
//     const savedUsers = await AsyncStorage.getItem('users');
//     let users: User[] = savedUsers ? JSON.parse(savedUsers) : [];

//     if (users.find(u => u.username === username)) {
//       return { success: false, message: 'Bu istifadəçi adı artıq mövcuddur!' };
//     }

//     const newUser = { username, password };
//     users.push(newUser);
//     await AsyncStorage.setItem('users', JSON.stringify(users));
//     setUser(newUser);
//     await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));

//     return { success: true, message: 'Qeydiyyat uğurla tamamlandı' };
//   };

//   const logout = async () => {
//     setUser(null);
//     await AsyncStorage.removeItem('currentUser');
//   };

//   return (
//     <UserContext.Provider value={{ user, login, register, logout }}>
//       {children}
//     </UserContext.Provider>
//   );
// };

// export const useUser = () => {
//   const context = useContext(UserContext);
//   if (!context) throw new Error('useUser yalnız UserProvider içində istifadə edilə bilər');
//   return context;
// };



import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Profile = {
  firstName: string;
  lastName: string;
  avatar?: string;
};

export type User = {
  username: string;
  password: string;
  profile?: Profile;
};

type UserContextType = {
  user: User | null | undefined;
  setUser: React.Dispatch<React.SetStateAction<User | null | undefined>>; // əlavə et
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
};


const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  // Mövcud istifadəçini yükləmək
  useEffect(() => {
    const loadUser = async () => {
      const savedUser = await AsyncStorage.getItem('currentUser');
      if (savedUser) setUser(JSON.parse(savedUser));
      else setUser(null);
    };
    loadUser();
  }, []);

  // Login funksiyası
  const login = async (username: string, password: string): Promise<boolean> => {
    const savedUsers = await AsyncStorage.getItem('users');
    if (!savedUsers) return false;

    const users: User[] = JSON.parse(savedUsers);
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      setUser(found);
      await AsyncStorage.setItem('currentUser', JSON.stringify(found));
      return true;
    }
    return false;
  };

  // Register funksiyası
  const register = async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    const savedUsers = await AsyncStorage.getItem('users');
    let users: User[] = savedUsers ? JSON.parse(savedUsers) : [];

    if (users.find(u => u.username === username)) {
      return { success: false, message: 'Bu istifadəçi adı artıq mövcuddur!' };
    }

    const newUser: User = { username, password };
    users.push(newUser);
    await AsyncStorage.setItem('users', JSON.stringify(users));

    setUser(newUser);
    await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));

    return { success: true, message: 'Qeydiyyat uğurla tamamlandı' };
  };

  // Logout funksiyası
  const logout = async (): Promise<void> => {
    setUser(null);
    await AsyncStorage.removeItem('currentUser');
  };

  return (
<UserContext.Provider value={{ user, setUser, login, register, logout }}>
  {children}
</UserContext.Provider>
  );
};

// Hook
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser yalnız UserProvider içində istifadə edilə bilər');
  return context;
};
