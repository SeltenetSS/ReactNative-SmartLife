import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useUser } from '../../contexts/UserContext';
import { useRouter } from 'expo-router';

const COLORS = {
  primary: '#3B82F6',
  dark: '#1E293B',
  light: '#94A3B8',
  background: '#F0F4FF',
  white: '#FFF',
};

const { width, height } = Dimensions.get('window');

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { user, register } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace('/home');
    }
  }, [user]);

  const handleRegister = async () => {
    if (username.trim().length < 3) {
      Alert.alert('Xəta', 'İstifadəçi adı ən az 3 simvol olmalıdır');
      return;
    }
    if (password.length < 4) {
      Alert.alert('Xəta', 'Şifrə ən az 4 simvol olmalıdır');
      return;
    }

    const result = await register(username.trim(), password);
    if (!result.success) {
      Alert.alert('Xəta', result.message);
      return;
    }

    Alert.alert('Uğurlu', 'Qeydiyyat tamamlandı! İndi daxil ola bilərsiniz.');
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      {/* Üst dalğa */}
      <Svg
        width={width}
        height={150}
        style={styles.topWave}
        viewBox="0 0 1440 320"
      >
        <Path
          fill={COLORS.primary}
          fillOpacity="0.3"
          d="M0,160L48,165.3C96,171,192,181,288,181.3C384,181,480,171,576,144C672,117,768,75,864,74.7C960,75,1056,117,1152,117.3C1248,117,1344,75,1392,53.3L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        />
      </Svg>

      <Text style={styles.title}>Qeydiyyatdan keç</Text>

      <TextInput
        style={styles.input}
        placeholder="İstifadəçi adınızı daxil edin"
        placeholderTextColor={COLORS.light}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <View style={{ position: 'relative', width: '100%' }}>
        <TextInput
          style={styles.input}
          placeholder="Şifrənizi daxil edin"
          placeholderTextColor={COLORS.light}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity
          style={styles.showHideButton}
          onPress={() => setShowPassword(!showPassword)}
          activeOpacity={0.7}
        >
          <Text style={{ color: COLORS.primary, fontWeight: '600' }}>
            {showPassword ? 'Gizlə' : 'Göstər'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Qeydiyyatdan keç</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Hesabınız var?</Text>
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text style={styles.footerLink}> Daxil olun</Text>
        </TouchableOpacity>
      </View>

      {/* Alt dalğa */}
      <Svg
        width={width}
        height={120}
        style={styles.bottomWave}
        viewBox="0 0 1440 320"
      >
        <Path
          fill={COLORS.primary}
          fillOpacity="0.15"
          d="M0,64L48,58.7C96,53,192,43,288,58.7C384,75,480,117,576,138.7C672,160,768,160,864,165.3C960,171,1056,181,1152,176C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    paddingHorizontal: 28,
    position: 'relative',
  },
  topWave: {
    position: 'absolute',
    top: 0,
  },
  bottomWave: {
    position: 'absolute',
    bottom: 0,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: COLORS.dark,
    marginBottom: 40,
    textAlign: 'center',
    zIndex: 1,
  },
  input: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
    fontSize: 18,
    color: COLORS.dark,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: COLORS.light,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  showHideButton: {
    position: 'absolute',
    right: 18,
    top: 18,
  },
  button: {
    marginTop: 12,
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 20,
  },
  footer: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    zIndex: 1,
  },
  footerText: {
    color: COLORS.dark,
    fontSize: 15,
  },
  footerLink: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 15,
  },
});
