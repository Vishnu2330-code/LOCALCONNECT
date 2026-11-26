import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, MapPin, Zap, Droplet, Wind, Sparkles, Bike, ShieldCheck, Star } from 'lucide-react-native';
import colors from '../../src/theme/colors';
import { INITIAL_CATEGORIES } from '@localconnect/shared';

const iconMap = {
  Zap: Zap,
  Droplet: Droplet,
  Wind: Wind,
  Sparkles: Sparkles,
  Bike: Bike,
};

export default function CustomerHomeScreen() {
  const router = useRouter();
  const [locality, setLocality] = useState('Avinashi Road');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Top Header Location Bar */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>LOCALCONNECT</Text>
          <View style={styles.locationRow}>
            <MapPin size={14} color={colors.primary} />
            <Text style={styles.locationText}>{locality}, Madurai</Text>
          </View>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Madurai</Text>
        </View>
      </View>

      {/* Search Input Box */}
      <View style={styles.searchBox}>
        <Search size={18} color={colors.textSecondary} style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search electrician, plumber, AC..."
          placeholderTextColor={colors.textSecondary}
          style={styles.searchInput}
        />
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>Certified Doorstep Service</Text>
          <Text style={styles.bannerSubtitle}>Verified local technicians across Madurai with clear pricing.</Text>
        </View>
        <ShieldCheck size={36} color="#FFF" style={{ opacity: 0.9 }} />
      </View>

      {/* Categories Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Categories</Text>
        <View style={styles.categoryGrid}>
          {INITIAL_CATEGORIES.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Zap;
            return (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryCard}
                onPress={() => router.push('/(customer)/explore')}
                activeOpacity={0.7}
              >
                <View style={styles.iconCircle}>
                  <IconComponent size={24} color={colors.primary} />
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
                <Text style={styles.categoryPrice}>From ₹{Math.round(cat.startingPricePaise / 100)}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Verified Providers Section */}
      <View style={[styles.section, { marginBottom: 30 }]}>
        <Text style={styles.sectionTitle}>Featured Technicians Near You</Text>
        
        <View style={styles.providerCard}>
          <View style={styles.providerHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>R</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.providerName}>Ramesh Kumar (Electrician)</Text>
              <Text style={styles.businessName}>SparkWave Electrical Works</Text>
              <View style={styles.ratingRow}>
                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.ratingText}>4.9 (38 reviews) • Avinashi Road</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() => router.push('/(customer)/explore')}
          >
            <Text style={styles.bookBtnText}>View Services & Book</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.providerCard}>
          <View style={styles.providerHeader}>
            <View style={[styles.avatar, { backgroundColor: '#0284C7' }]}>
              <Text style={styles.avatarText}>M</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.providerName}>Muthu Vijay (AC Specialist)</Text>
              <Text style={styles.businessName}>FrostAir AC Solutions</Text>
              <View style={styles.ratingRow}>
                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.ratingText}>4.9 (45 reviews) • Kangeyam Road</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() => router.push('/(customer)/explore')}
          >
            <Text style={styles.bookBtnText}>View Services & Book</Text>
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
    marginBottom: 16,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  badge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
  },
  banner: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  bannerSubtitle: {
    color: '#E0E7FF',
    fontSize: 11,
    marginTop: 3,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3E8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  categoryPrice: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  },
  providerCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  providerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 16,
  },
  providerName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  businessName: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  bookBtn: {
    backgroundColor: '#F5F3FF',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  bookBtnText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
});
