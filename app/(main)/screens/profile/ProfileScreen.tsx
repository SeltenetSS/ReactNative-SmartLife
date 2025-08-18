import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useUser } from '../../../../contexts/UserContext';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';


export default function ProfileScreen() {
  const { user, setUser } = useUser();
  const { language } = useSettings();
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [avatar, setAvatar] = useState<string | undefined>(undefined);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profileData = await AsyncStorage.getItem('profile');
      if (profileData) {
        const parsed = JSON.parse(profileData);
        setFirstName(parsed.firstName || '');
        setLastName(parsed.lastName || '');
        setAvatar(parsed.avatar || undefined);
      }
    } catch (error) {
      console.log('Profile load error:', error);
    }
  };

  const saveProfile = async () => {
    if (!firstName || !lastName) {
      Alert.alert(strings[language].error, 'Ad və soyad boş ola bilməz');
      return;
    }

    if (!user) {
      Alert.alert(strings[language].error, 'İstifadəçi mövcud deyil');
      return;
    }

    const profileData = { firstName, lastName, avatar };
    try {
      await AsyncStorage.setItem('profile', JSON.stringify(profileData));
      setUser({ ...user, profile: profileData, username: user.username, password: user.password });
      Alert.alert('Uğurlu', 'Profiliniz yadda saxlanıldı');
    } catch (error) {
      console.log('Profile save error:', error);
    }
  };

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(strings[language].error, 'Fotoqraf icazəsi verilməyib');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: strings[language].profile,
          headerBackVisible: false,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          ),
        }}
      />

     
      <TouchableOpacity onPress={pickAvatar}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text>Avatar seç</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder={strings[language].firstNamePlaceholder} 
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder={strings[language].lastNamePlaceholder}
        value={lastName}
        onChangeText={setLastName}
      />

      <TouchableOpacity style={styles.button} onPress={saveProfile}>
        <Text style={styles.buttonText}>{strings[language].saveProfile}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 20 },
  avatarPlaceholder: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#ddd', justifyContent: 'center', alignItems: 'center', marginBottom: 20
  },
  input: {
    width: '100%', borderWidth: 1, borderColor: '#ccc',
    padding: 12, borderRadius: 8, marginBottom: 15
  },
  button: {
    backgroundColor: '#3B82F6', paddingVertical: 14, paddingHorizontal: 40,
    borderRadius: 12
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
