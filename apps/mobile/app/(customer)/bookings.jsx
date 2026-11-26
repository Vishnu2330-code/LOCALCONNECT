import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Calendar, Clock, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react-native';
import colors from '../../src/theme/colors';

const sampleBookings = [
  {
    id: 'b1',
    number: 'LC-4821',
    service: 'Complete Switchboard & Wiring Inspection',
    provider: 'Ramesh Kumar (SparkWave)',
    date: '2026-11-25',
    time: '10:00 - 11:30',
    locality: 'KK Nagar, Madurai',
    status: 'on_the_way',
    startOtp: '8391',
    amount: '₹427',
  },
  {
    id: 'b2',
    number: 'LC-1001',
    service: 'Doorstep Bike General Service',
    provider: 'Saravanan Auto Clinic',
    date: '2026-11-22',
    time: '14:00 - 15:30',
    locality: 'Anna Nagar, Madurai',
    status: 'completed',
    amount: '₹399',
  },
];

export default function CustomerBookingsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>My Appointments</Text>
      <Text style={styles.subtitle}>Track service status and security verification OTPs</Text>

      <View style={styles.list}>
        {sampleBookings.map((b) => (
          <View key={b.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.refNumber}>#{b.number}</Text>
              <View
                style={[
                  styles.statusBadge,
                  b.status === 'completed' ? styles.statusCompleted : styles.statusActive,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    b.status === 'completed' ? styles.statusTextCompleted : styles.statusTextActive,
                  ]}
                >
                  {b.status.replace(/_/g, ' ')}
                </Text>
              </View>
            </View>

            <Text style={styles.serviceName}>{b.service}</Text>
            <Text style={styles.providerName}>Technician: {b.provider}</Text>

            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <Calendar size={12} color={colors.primary} />
                <Text style={styles.detailText}>{b.date}</Text>
              </View>
              <View style={styles.detailItem}>
                <Clock size={12} color={colors.primary} />
                <Text style={styles.detailText}>{b.time}</Text>
              </View>
            </View>

            {b.startOtp && (
              <View style={styles.otpBox}>
                <Text style={styles.otpLabel}>Service Start Verification Code:</Text>
                <Text style={styles.otpValue}>{b.startOtp}</Text>
                <Text style={styles.otpDesc}>Share with technician upon arrival at your doorstep.</Text>
              </View>
            )}

            <View style={styles.cardFooter}>
              <Text style={styles.totalLabel}>Total: <Text style={{ fontWeight: '900', color: colors.textPrimary }}>{b.amount}</Text></Text>
              <Text style={styles.localityText}>{b.locality}</Text>
            </View>
          </View>
        ))}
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
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 20,
  },
  list: {
    gap: 14,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  refNumber: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: '#EEF2FF',
  },
  statusCompleted: {
    backgroundColor: '#ECFDF5',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  statusTextActive: {
    color: colors.primary,
  },
  statusTextCompleted: {
    color: '#059669',
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  providerName: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  otpBox: {
    backgroundColor: '#FAF5FF',
    borderWidth: 1,
    borderColor: '#E9D5FF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  otpLabel: {
    fontSize: 10,
    color: '#6B21A8',
    fontWeight: '600',
  },
  otpValue: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 4,
    color: colors.primary,
    marginVertical: 4,
  },
  otpDesc: {
    fontSize: 10,
    color: '#7E22CE',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  totalLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  localityText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
});
