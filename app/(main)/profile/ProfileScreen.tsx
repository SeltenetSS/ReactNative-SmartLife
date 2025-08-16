import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useUser } from '../../../contexts/UserContext';

export default function ProfileScreen() {
  const { user, setUser } = useUser();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [avatar, setAvatar] = useState<string | undefined>(undefined); // undefined ilə uyğundur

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
      Alert.alert('Xəta', 'Ad və soyad boş ola bilməz');
      return;
    }

    if (!user) {
      Alert.alert('Xəta', 'İstifadəçi mövcud deyil');
      return;
    }

    const profileData = { 
      firstName, 
      lastName, 
      avatar: avatar // artıq string | undefined ilə uyğundur
    };

    try {
      await AsyncStorage.setItem('profile', JSON.stringify(profileData));

      // user mövcuddur deyə TypeScript xəbərdarlıq verməyəcək
      setUser({
        ...user,
        profile: profileData,
        username: user.username,
        password: user.password
      });

      Alert.alert('Uğurlu', 'Profiliniz yadda saxlanıldı');
    } catch (error) {
      console.log('Profile save error:', error);
    }
  };

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Xəta', 'Fotoqraf icazəsi verilməyib');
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
        placeholder="Ad"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Soyad"
        value={lastName}
        onChangeText={setLastName}
      />

      <TouchableOpacity style={styles.button} onPress={saveProfile}>
        <Text style={styles.buttonText}>Yadda saxla</Text>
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
