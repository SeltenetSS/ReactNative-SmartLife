
// import React, { useEffect } from 'react';
// import { createDrawerNavigator } from '@react-navigation/drawer';
// import { withLayoutContext } from 'expo-router';
// import { useUser } from '../../contexts/UserContext';
// import { useRouter } from 'expo-router';
// import CustomDrawerContent from '../../components/CustomDrawerContent';

// const DrawerNavigator = createDrawerNavigator();
// const Drawer = withLayoutContext(DrawerNavigator.Navigator);

// export default function MainLayout() {
//   const { user } = useUser();
//   const router = useRouter();

//   useEffect(() => {
//     if (!user) {
//       router.replace('/(auth)/login'); 
//     }
//   }, [user]);

//   return (
//   <Drawer drawerContent={() => <CustomDrawerContent />} >

//       <Drawer.Screen name="home" options={{ title: 'Ana Səhifə' }} />
//       <Drawer.Screen name="tasks" options={{ title: 'Tapşırıqlar' }} />
//       <Drawer.Screen name="notes" options={{ title: 'Qeydlər' }} />
//       <Drawer.Screen name="weather" options={{ title: 'Hava Proqnozu' }} />
//       <Drawer.Screen name="news" options={{ title: 'Xəbərlər' }} />
//       <Drawer.Screen name="profile" options={{ title: 'Profil' }} />
//       <Drawer.Screen name="settings" options={{ title: 'Ayarlar' }} />
//     </Drawer>
//   );
// }




import React, { useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { withLayoutContext } from 'expo-router';
import { useUser } from '../../contexts/UserContext';
import { useRouter } from 'expo-router';
import CustomDrawerContent from '../../components/CustomDrawerContent';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const DrawerNavigator = createDrawerNavigator();
const Drawer = withLayoutContext(DrawerNavigator.Navigator);

function DrawerWithSafeArea() {
  const insets = useSafeAreaInsets();

  return (
    <Drawer
      screenOptions={({ navigation }) => ({
        headerShown: true,
        headerLeft: () => (
          <TouchableOpacity onPress={() => navigation.toggleDrawer()} style={{ marginLeft: 10 }}>
            <Ionicons name="menu" size={28} color="black" />
          </TouchableOpacity>
        ),
        drawerStyle: {
          paddingTop: insets.top,
        },
      })}
      drawerContent={() => <CustomDrawerContent />}
    >
      <Drawer.Screen name="home" options={{ title: 'Ana Səhifə' }} />
      <Drawer.Screen name="tasks" options={{ title: 'Tapşırıqlar' }} />
      <Drawer.Screen name="notes" options={{ title: 'Qeydlər' }} />
      <Drawer.Screen name="weather" options={{ title: 'Hava Proqnozu' }} />
      <Drawer.Screen name="news" options={{ title: 'Xəbərlər' }} />
      <Drawer.Screen name="profile" options={{ title: 'Profil' }} />
      <Drawer.Screen name="settings" options={{ title: 'Ayarlar' }} />
    </Drawer>
  );
}

export default function MainLayout() {
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace('/(auth)/login');
    }
  }, [user]);

  return (
    <SafeAreaProvider>
      <DrawerWithSafeArea />
    </SafeAreaProvider>
  );
}
