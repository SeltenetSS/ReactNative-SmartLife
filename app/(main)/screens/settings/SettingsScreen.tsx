
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch, Alert } from 'react-native';
import { useUser } from '../../../../contexts/UserContext';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';

export default function SettingsScreen() {
  const { logout } = useUser();
  const { isDarkTheme, toggleTheme, language, toggleLanguage } = useSettings();

  const handleLogout = async () => {
    await logout();
    Alert.alert(strings[language].logout, strings[language].logout + ' tamamlandı');
  };

  return (
    <View style={[styles.container, isDarkTheme && styles.darkContainer]}>
      <View style={styles.settingItem}>
        <Text style={[styles.label, isDarkTheme && styles.darkText]}>{strings[language].theme}</Text>
        <Switch value={isDarkTheme} onValueChange={toggleTheme} />
      </View>

      <View style={styles.settingItem}>
        <Text style={[styles.label, isDarkTheme && styles.darkText]}>{strings[language].language}</Text>
        <TouchableOpacity onPress={toggleLanguage} style={styles.langButton}>
          <Text style={styles.langText}>{language.toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>{strings[language].logout}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  darkContainer: { backgroundColor: '#121212' },
  settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  label: { fontSize: 16, color: '#000' },
  darkText: { color: '#fff' },
  langButton: { paddingVertical: 6, paddingHorizontal: 12, borderWidth: 1, borderRadius: 8, borderColor: '#3B82F6' },
  langText: { color: '#3B82F6', fontWeight: 'bold' },
  logoutButton: { marginTop: 40, backgroundColor: '#EF4444', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
