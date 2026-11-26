import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import colors from '../src/theme/colors';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>LC</Text>
        </View>
        <Text style={styles.title}>LOCALCONNECT</Text>
        <Text style={styles.tagline}>Local Experts. Instant Solutions.</Text>
        <View style={styles.cityPill}>
          <View style={styles.activeDot} />
          <Text style={styles.cityText}>Live in Madurai, Tamil Nadu</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Text style={styles.selectionLabel}>Select your role to get started:</Text>

        <TouchableOpacity
          style={styles.customerButton}
          onPress={() => router.push('/(customer)')}
          activeOpacity={0.8}
        >
          <Text style={styles.customerButtonText}>I Need a Service (Customer)</Text>
          <Text style={styles.buttonSubtext}>Find & book verified electricians, plumbers, AC tech...</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.providerButton}
          onPress={() => router.push('/(provider)')}
          activeOpacity={0.8}
        >
          <Text style={styles.providerButtonText}>I Provide Services (Professional)</Text>
          <Text style={styles.providerSubtext}>Receive appointment requests & manage earnings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginLink}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.loginLinkText}>Already have an account? <Text style={{ color: colors.primary, fontWeight: '700' }}>Log In</Text></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'space-between',
    padding: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 16,
  },
  logoText: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '900',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    fontWeight: '500',
  },
  cityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 16,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  cityText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4338CA',
  },
  actions: {
    width: '100%',
  },
  selectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 12,
  },
  customerButton: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  customerButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonSubtext: {
    color: '#E0E7FF',
    fontSize: 12,
    marginTop: 4,
  },
  providerButton: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  providerButtonText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  providerSubtext: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  loginLink: {
    alignItems: 'center',
    padding: 8,
  },
  loginLinkText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
