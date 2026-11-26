import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import colors from '../../src/theme/colors';

export default function ProviderEarningsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Earnings & Ledger</Text>
      <Text style={styles.subtitle}>Payout accounting with 10% marketplace commission</Text>

      {/* Metric Cards */}
      <View style={styles.cardContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Gross Invoiced</Text>
          <Text style={styles.statValue}>₹4,270</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Platform Fee (10%)</Text>
          <Text style={[styles.statValue, { color: '#DC2626' }]}>-₹427</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Eligible Balance</Text>
          <Text style={[styles.statValue, { color: '#059669' }]}>₹3,843</Text>
        </View>
      </View>

      <View style={styles.ledgerCard}>
        <Text style={styles.ledgerTitle}>Recent Completed Bookings</Text>
        
        <View style={styles.ledgerRow}>
          <View>
            <Text style={styles.ledgerRef}>Booking #LC-4821</Text>
            <Text style={styles.ledgerDate}>Nov 24, 2026 • Switchboard Repair</Text>
          </View>
          <Text style={styles.creditText}>+₹384.30</Text>
        </View>

        <View style={styles.ledgerRow}>
          <View>
            <Text style={styles.ledgerRef}>Booking #LC-1001</Text>
            <Text style={styles.ledgerDate}>Nov 22, 2026 • Electrical Rewiring</Text>
          </View>
          <Text style={styles.creditText}>+₹3,458.70</Text>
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
  cardContainer: {
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.textPrimary,
    marginTop: 4,
  },
  ledgerCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 30,
  },
  ledgerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  ledgerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  ledgerRef: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  ledgerDate: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  creditText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#059669',
  },
});
