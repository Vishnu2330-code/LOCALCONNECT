import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Globe, Shield, LogOut, ChevronRight, MapPin } from 'lucide-react-native';
import colors from '../../src/theme/colors';
import { useMobileAuthStore } from '../../src/store/useMobileAuthStore';

export default function CustomerProfileScreen() {
  const router = useRouter();
  const { user, language, setLanguage, logout } = useMobileAuthStore();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Profile</Text>

      {/* User Card */}
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.fullName?.charAt(0) || 'K'}</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.userName}>{user?.fullName || 'Karthik Subramanian'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'karthik@example.com'}</Text>
          <Text style={styles.userCity}>Madurai, Tamil Nadu</Text>
        </View>
      </View>

      {/* Settings Options */}
      <View style={styles.optionsList}>
        <TouchableOpacity style={styles.optionRow} onPress={toggleLanguage}>
          <View style={styles.optionLeft}>
            <Globe size={18} color={colors.primary} />
            <Text style={styles.optionText}>Language / மொழி</Text>
          </View>
          <Text style={styles.langValue}>{language === 'en' ? 'English (Switch தமிழ்)' : 'தமிழ் (Switch En)'}</Text>
        </TouchableOpacity>

        <View style={styles.optionRow}>
          <View style={styles.optionLeft}>
            <MapPin size={18} color={colors.primary} />
            <Text style={styles.optionText}>Default Service City</Text>
          </View>
          <Text style={styles.optionValue}>Madurai</Text>
        </View>

        <View style={styles.optionRow}>
          <View style={styles.optionLeft}>
            <Shield size={18} color={colors.primary} />
            <Text style={styles.optionText}>Security & Privacy</Text>
          </View>
          <ChevronRight size={18} color={colors.textSecondary} />
        </View>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <LogOut size={16} color="#DC2626" style={{ marginRight: 6 }} />
        <Text style={styles.logoutBtnText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 20,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '800',
  },
  userName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  userEmail: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  userCity: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  optionsList: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 20,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  langValue: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
  },
  optionValue: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 14,
  },
  logoutBtnText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '700',
  },
});
