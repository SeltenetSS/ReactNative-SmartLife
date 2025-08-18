import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch, Alert } from 'react-native';
import { useUser } from '../../../../contexts/UserContext';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const { logout } = useUser();
  const { isDarkTheme, toggleTheme, language, toggleLanguage } = useSettings();
  const router = useRouter();
  const t = strings[language];

  const dynamicColors = {
    background: isDarkTheme ? '#121212' : '#F9FAFB',
    card: isDarkTheme ? '#1E293B' : '#fff',
    text: isDarkTheme ? '#fff' : '#1E293B',
    secondaryText: isDarkTheme ? '#94A3B8' : '#6B7280',
    accent: '#3B82F6',
    logout: '#EF4444',
  };
const handleLogout = () => {
  Alert.alert(
    t.logout, 
    `${t.logout} etmək istədiyinizə əminsiniz?`, 
    [
      {
        text: t.cancel,  
        style: 'cancel',
      },
      {
        text: t.logout,  
        onPress: async () => {
          await logout(); 
          Alert.alert(t.logout, `${t.logout} tamamlandı`);
        },
        style: 'destructive',
      },
    ]
  );
};

  return (
    <View style={[styles.container, { backgroundColor: dynamicColors.background }]}>
      

      <Stack.Screen
        options={{
          title: t.settings,
          headerBackVisible: false,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={dynamicColors.text} />
            </TouchableOpacity>
          ),
        }}
      />

     
      <View style={[styles.card, { backgroundColor: dynamicColors.card }]}>
        <View style={styles.settingItem}>
          <Text style={[styles.label, { color: dynamicColors.text }]}>{t.theme}</Text>
          <Switch value={isDarkTheme} onValueChange={toggleTheme} />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: dynamicColors.card }]}>
        <View style={styles.settingItem}>
          <Text style={[styles.label, { color: dynamicColors.text }]}>{t.language}</Text>
          <TouchableOpacity onPress={toggleLanguage} style={[styles.langButton, { borderColor: dynamicColors.accent }]}>
            <Text style={[styles.langText, { color: dynamicColors.accent }]}>{language.toUpperCase()}</Text>
          </TouchableOpacity>
        </View>
      </View>

     
      <TouchableOpacity style={[styles.logoutButton, { backgroundColor: dynamicColors.logout }]} onPress={handleLogout}>
        <Text style={styles.logoutText}>{t.logout}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: { borderRadius: 12, padding: 15, marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 3 },
  settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 16, fontWeight: '500' },
  langButton: { paddingVertical: 6, paddingHorizontal: 14, borderWidth: 1, borderRadius: 10 },
  langText: { fontWeight: '600' },
  logoutButton: { marginTop: 40, paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
