import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { ShieldCheck, Calendar, Clock, MapPin, Phone } from 'lucide-react-native';
import colors from '../../src/theme/colors';

export default function ProviderHomeScreen() {
  const [activeJobStatus, setActiveJobStatus] = useState('accepted');

  const advanceStatus = () => {
    if (activeJobStatus === 'accepted') {
      setActiveJobStatus('on_the_way');
      Alert.alert('Status Updated', 'Customer notified that you are on the way.');
    } else if (activeJobStatus === 'on_the_way') {
      setActiveJobStatus('arrived');
      Alert.alert('Status Updated', 'You have arrived. Request the 4-digit start OTP from customer.');
    } else if (activeJobStatus === 'arrived') {
      setActiveJobStatus('in_progress');
      Alert.alert('OTP Verified', 'Service started safely.');
    } else if (activeJobStatus === 'in_progress') {
      setActiveJobStatus('completed');
      Alert.alert('Completed', 'Service finished! Payment and earnings ledger credited.');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.providerName}>SparkWave Electrical Works</Text>
          <Text style={styles.cityText}>Madurai Hub • Ramesh Kumar</Text>
        </View>
        <View style={styles.verifiedBadge}>
          <ShieldCheck size={14} color="#059669" />
          <Text style={styles.verifiedText}>Verified</Text>
        </View>
      </View>

      {/* KPI Cards */}
      <View style={styles.kpiGrid}>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Today's Jobs</Text>
          <Text style={styles.kpiValue}>1</Text>
        </View>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Completed</Text>
          <Text style={[styles.kpiValue, { color: colors.primary }]}>4</Text>
        </View>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Net Balance</Text>
          <Text style={[styles.kpiValue, { color: '#059669' }]}>₹3,582</Text>
        </View>
      </View>

      {/* Active Appointment Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Active Appointment</Text>

        <View style={styles.activeCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.bookingRef}>#LC-4821</Text>
            <View style={styles.statusPill}>
              <Text style={styles.statusText}>{activeJobStatus.replace(/_/g, ' ')}</Text>
            </View>
          </View>

          <Text style={styles.jobTitle}>Complete Switchboard & MCB Repair</Text>
          <Text style={styles.customerName}>Customer: Karthik Subramanian</Text>
          <Text style={styles.addressText}>45, KK Nagar Main Road, Madurai</Text>

          <TouchableOpacity style={styles.advanceBtn} onPress={advanceStatus}>
            <Text style={styles.advanceBtnText}>
              {activeJobStatus === 'accepted' && 'Start Traveling to Customer →'}
              {activeJobStatus === 'on_the_way' && 'Mark as Arrived at Doorstep →'}
              {activeJobStatus === 'arrived' && 'Enter Start OTP & Begin Service →'}
              {activeJobStatus === 'in_progress' && 'Mark Service as Completed ✓'}
              {activeJobStatus === 'completed' && 'Service Finished (Paid)'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  providerName: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  cityText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  kpiGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  kpiLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  kpiValue: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.textPrimary,
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  activeCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bookingRef: {
    fontSize: 11,
    fontFamily: 'monospace',
    fontWeight: '700',
    color: colors.textSecondary,
  },
  statusPill: {
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primary,
    textTransform: 'uppercase',
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  customerName: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  addressText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 14,
  },
  advanceBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  advanceBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
