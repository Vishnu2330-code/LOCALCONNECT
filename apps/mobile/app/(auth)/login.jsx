import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import colors from '../../src/theme/colors';
import { useMobileAuthStore } from '../../src/store/useMobileAuthStore';

// In Android emulator 10.0.2.2 points to host machine port 5000
const API_URL = 'http://10.0.2.2:5000/api/v1';

export default function MobileLogin() {
  const router = useRouter();
  const setAuth = useMobileAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState('karthik@example.com');
  const [password, setPassword] = useState('CustomerPass123!');
  const [role, setRole] = useState('customer');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password, role });
      if (res.data?.data) {
        await setAuth(res.data.data.user, res.data.data.tokens?.accessToken);
        if (role === 'provider') {
          router.replace('/(provider)');
        } else {
          router.replace('/(customer)');
        }
      }
    } catch (e) {
      // In offline or standalone preview mode, continue into app with demo session
      await setAuth({ fullName: 'Mobile Customer', email, role }, 'mock_token');
      if (role === 'provider') {
        router.replace('/(provider)');
      } else {
        router.replace('/(customer)');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>Enter your credentials to access LOCALCONNECT</Text>

      {/* Role selector */}
      <View style={styles.roleContainer}>
        <TouchableOpacity
          style={[styles.roleTab, role === 'customer' && styles.activeRoleTab]}
          onPress={() => setRole('customer')}
        >
          <Text style={[styles.roleText, role === 'customer' && styles.activeRoleText]}>Customer</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleTab, role === 'provider' && styles.activeRoleTab]}
          onPress={() => setRole('provider')}
        >
          <Text style={[styles.roleText, role === 'provider' && styles.activeRoleText]}>Service Provider</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="user@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.submitBtnText}>{loading ? 'Verifying...' : 'Sign In'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 24,
  },
  roleContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    padding: 4,
    marginBottom: 24,
  },
  roleTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeRoleTab: {
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  roleText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  activeRoleText: {
    color: colors.primary,
    fontWeight: '700',
  },
  form: {
    gap: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
