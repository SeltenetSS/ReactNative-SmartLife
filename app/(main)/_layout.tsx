import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { withLayoutContext } from 'expo-router';
import { useUser } from '../../contexts/UserContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useRouter } from 'expo-router';
import CustomDrawerContent from '../../components/CustomDrawerContent';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { strings } from '../../constants/strings';

const DrawerNavigator = createDrawerNavigator();
const Drawer = withLayoutContext(DrawerNavigator.Navigator);

function DrawerWithSafeArea() {
  const insets = useSafeAreaInsets();
  const { user } = useUser();
  const router = useRouter();
  const { isDarkTheme, language } = useSettings();
  const iconColor = isDarkTheme ? '#fff' : '#000';
  const backgroundColor = isDarkTheme ? '#1E293B' : '#fff';
  const headerBg = isDarkTheme ? '#121212' : '#fff';
  const headerTint = isDarkTheme ? '#fff' : '#000';

  React.useEffect(() => {
    if (!user) router.replace('/(auth)/login');
  }, [user]);

  return (
    <Drawer
      screenOptions={({ navigation }) => ({
        headerShown: true,
        headerStyle: { backgroundColor: headerBg },
        headerTintColor: headerTint,
        headerLeft: () => (
          <TouchableOpacity onPress={() => navigation.toggleDrawer()} style={{ marginLeft: 10 }}>
            <Ionicons name="menu" size={28} color={iconColor} />
          </TouchableOpacity>
        ),
        drawerStyle: { backgroundColor, paddingTop: insets.top },
      })}
      drawerContent={() => <CustomDrawerContent />}
    >
      <Drawer.Screen name="home" options={{ title: strings[language].home }} />
      <Drawer.Screen name="tasks" options={{ title: strings[language].tasks }} />
      <Drawer.Screen name="notes" options={{ title: strings[language].notes }} />
      <Drawer.Screen name="weather" options={{ title: strings[language].weather }} />
      <Drawer.Screen name="news" options={{ title: strings[language].news }} />
      <Drawer.Screen name="profile" options={{ title: strings[language].profile }} />
      <Drawer.Screen name="settings" options={{ title: strings[language].settings }} />
    </Drawer>
  );
}

export default function MainLayout() {
  return (
    <SafeAreaProvider>
      <DrawerWithSafeArea />
    </SafeAreaProvider>
  );
}
