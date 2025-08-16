
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useUser } from '../../contexts/UserContext';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { user, login, register } = useUser();

  useEffect(() => {
    if (user) {
      router.replace('/(main)/home');
    }
  }, [user]);

  const handleSubmit = async () => {
    if (username.trim().length < 3) {
      Alert.alert('Xəta', 'İstifadəçi adı ən az 3 simvol olmalıdır');
      return;
    }
    if (password.length < 4) {
      Alert.alert('Xəta', 'Şifrə ən az 4 simvol olmalıdır');
      return;
    }

    if (isLogin) {
      const success = await login(username.trim(), password);
      if (!success) {
        Alert.alert('Xəta', 'İstifadəçi adı və ya şifrə səhvdir');
      }
    } else {
      const result = await register(username.trim(), password);
      if (!result.success) {
        Alert.alert('Xəta', result.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Dalğalı background */}
      <Svg height={height * 0.4} width={width} style={styles.wave}>
        <Path
          d={`M0 ${height * 0.2} Q${width / 2} ${height * 0.4}, ${width} ${height * 0.2} L${width} 0 L0 0 Z`}
          fill="#afeeee"
        />
        <Path
          d={`M0 ${height * 0.25} Q${width / 2} ${height * 0.45}, ${width} ${height * 0.25} L${width} 0 L0 0 Z`}
          fill="#dda0dd"
        />
      </Svg>

      <View style={styles.form}>
        <Text style={styles.title}>{isLogin ? 'Daxil olun' : 'Qeydiyyatdan keçin'}</Text>

        <TextInput
          style={styles.input}
          placeholder="İstifadəçi adı"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Şifrə"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>{isLogin ? 'Daxil ol' : 'Qeydiyyatdan keç'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text style={styles.switchText}>
            {isLogin ? 'Hesabınız yoxdur? Qeydiyyatdan keçin' : 'Artıq hesabınız var? Daxil olun'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  wave: { position: 'absolute', top: 0, left: 0 },
  form: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#afeeee',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  switchText: { textAlign: 'center', color: '#1e90ff', fontWeight: '600' },
});
