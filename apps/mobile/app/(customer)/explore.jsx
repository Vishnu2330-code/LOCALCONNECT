import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Clock, ShieldCheck, ArrowRight } from 'lucide-react-native';
import colors from '../../src/theme/colors';

const mobileServices = [
  {
    id: 's1',
    name: 'Complete Switchboard & MCB Repair',
    category: 'Electrician',
    price: '₹299',
    duration: '60 mins',
    provider: 'Ramesh Kumar (SparkWave)',
  },
  {
    id: 's2',
    name: 'Tap & Pipeline Leakage Fix',
    category: 'Plumber',
    price: '₹249',
    duration: '45 mins',
    provider: 'Senthil Nathan (Apex Hydro)',
  },
  {
    id: 's3',
    name: 'Split AC Foam & Jet Cleaning',
    category: 'AC Repair',
    price: '₹499',
    duration: '90 mins',
    provider: 'Muthu Vijay (FrostAir AC)',
  },
  {
    id: 's4',
    name: 'Doorstep Bike General Service',
    category: 'Bike Service',
    price: '₹399',
    duration: '75 mins',
    provider: 'Saravanan Auto Clinic',
  },
];

export default function CustomerExploreScreen() {
  const handleBook = (serviceName) => {
    Alert.alert(
      'Confirm Booking',
      `Book appointment for ${serviceName} in Madurai for tomorrow 10:00 AM?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => Alert.alert('Success', 'Booking requested! Provider will be notified immediately.'),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Services in Madurai</Text>
      <Text style={styles.subtitle}>Select a service to schedule appointment</Text>

      <View style={styles.list}>
        {mobileServices.map((s) => (
          <View key={s.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.categoryBadge}>{s.category}</Text>
              <View style={styles.timeRow}>
                <Clock size={12} color={colors.textSecondary} />
                <Text style={styles.timeText}>{s.duration}</Text>
              </View>
            </View>

            <Text style={styles.serviceName}>{s.name}</Text>
            <Text style={styles.providerText}>By {s.provider}</Text>

            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.priceLabel}>Service Charge</Text>
                <Text style={styles.priceText}>{s.price}</Text>
              </View>
              <TouchableOpacity style={styles.bookBtn} onPress={() => handleBook(s.name)}>
                <Text style={styles.bookBtnText}>Book Now</Text>
              </TouchableOpacity>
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
    gap: 12,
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
  categoryBadge: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primary,
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    textTransform: 'uppercase',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  providerText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 14,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  priceLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  priceText: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.textPrimary,
  },
  bookBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  bookBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
