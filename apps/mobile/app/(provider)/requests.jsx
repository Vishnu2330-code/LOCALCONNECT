import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import colors from '../../src/theme/colors';

const initialRequests = [
  {
    id: 'req1',
    ref: 'LC-9281',
    customer: 'Priya Rajendran',
    service: 'AC Inverter Jet Wash',
    date: '2026-11-26',
    time: '14:00 - 15:30',
    locality: 'Anna Nagar, Madurai',
    payout: '₹499',
  },
];

export default function ProviderRequestsScreen() {
  const [requests, setRequests] = useState(initialRequests);

  const handleAction = (id, action) => {
    Alert.alert('Action Confirmed', `Booking request ${action}ed!`);
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>New Booking Requests</Text>
      <Text style={styles.subtitle}>Accept or decline customer appointment requests</Text>

      {requests.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No pending booking requests right now.</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {requests.map((r) => (
            <View key={r.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.ref}>#{r.ref}</Text>
                <Text style={styles.payout}>{r.payout}</Text>
              </View>

              <Text style={styles.serviceName}>{r.service}</Text>
              <Text style={styles.customerName}>Customer: {r.customer}</Text>
              <Text style={styles.scheduleText}>{r.date} • {r.time}</Text>
              <Text style={styles.localityText}>{r.locality}</Text>

              <View style={styles.btnRow}>
                <TouchableOpacity
                  style={styles.declineBtn}
                  onPress={() => handleAction(r.id, 'declin')}
                >
                  <Text style={styles.declineText}>Decline</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={() => handleAction(r.id, 'accept')}
                >
                  <Text style={styles.acceptText}>Accept Booking</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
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
    gap: 12,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#FDE68A',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  ref: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  payout: {
    fontSize: 16,
    fontWeight: '900',
    color: '#059669',
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  customerName: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  scheduleText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '700',
    marginTop: 4,
  },
  localityText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  declineBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  declineText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '700',
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  acceptText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: '#FFF',
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
