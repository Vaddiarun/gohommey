import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet,
  SafeAreaView, Modal, FlatList, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import FilterChip from '../components/FilterChip';
import AvatarCircle from '../components/AvatarCircle';
import { FUEL_GOALS } from '../src/data/mockData';

const FILTERS = ['🥗 Meal Plans', '🥤 Drinks', '⚡ Snacks'];

export default function FuelScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('🥗 Meal Plans');
  const [promiseModal, setPromiseModal] = useState(false);
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Find Your Fuel Plan</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
        </TouchableOpacity>
      </View>

      {/* Trust Banner */}
      <View style={styles.trustBanner}>
        <Text style={styles.trustText}>✅ The GoHomeyy Fuel Promise</Text>
        <TouchableOpacity onPress={() => setPromiseModal(true)}>
          <Text style={styles.knowMore}>Know More</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search plans, ingredients, chefs..."
            placeholderTextColor="#A0A0A0"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {FILTERS.map(f => (
            <FilterChip key={f} label={f} active={activeFilter === f} onPress={() => setActiveFilter(f)} />
          ))}
        </ScrollView>

        {/* Goal Grid */}
        <Text style={styles.sectionTitle}>Choose Your Goal</Text>
        <View style={styles.grid}>
          {FUEL_GOALS.map(goal => (
            <TouchableOpacity
              key={goal.id}
              style={[styles.goalCard, { borderColor: goal.color + '55' }]}
              onPress={() => router.push({ pathname: '/plan-detail', params: { goalId: goal.id } })}
              activeOpacity={0.8}
            >
              <Text style={styles.goalIcon}>{goal.icon}</Text>
              <Text style={styles.goalLabel}>{goal.label}</Text>
              <Text style={styles.goalPrice}>From ₹{goal.price}/week</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Custom Plan Banner */}
        <TouchableOpacity style={styles.customBanner} onPress={() => router.push('/custom-plan')} activeOpacity={0.8}>
          <Text style={styles.customText}>Have a custom requirement? Get a Custom Plan →</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Promise Modal */}
      <Modal visible={promiseModal} transparent animationType="fade" onRequestClose={() => setPromiseModal(false)}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setPromiseModal(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>🌿 The GoHomeyy Fuel Promise</Text>
            <View style={styles.bullet}><Text style={styles.bulletDot}>✓</Text><Text style={styles.bulletText}>Every ingredient is sourced fresh daily from verified local farms.</Text></View>
            <View style={styles.bullet}><Text style={styles.bulletDot}>✓</Text><Text style={styles.bulletText}>All meals are nutritionist-approved and calorie-counted for your goal.</Text></View>
            <View style={styles.bullet}><Text style={styles.bulletDot}>✓</Text><Text style={styles.bulletText}>If any delivery misses quality standards, we replace it — no questions asked.</Text></View>
            <TouchableOpacity style={styles.modalBtn} onPress={() => setPromiseModal(false)}>
              <Text style={styles.modalBtnText}>Got it!</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backBtn: { marginRight: 12, padding: 4 },
  backArrow: { color: '#32CD32', fontSize: 30, lineHeight: 32 },
  title: { flex: 1, color: '#F5F5F5', fontSize: 20, fontWeight: 'bold' },
  trustBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#32CD3211',
    marginHorizontal: 20,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#32CD3233',
  },
  trustText: { color: '#32CD32', fontSize: 13, fontWeight: '600' },
  knowMore: { color: '#32CD32', fontSize: 13, textDecorationLine: 'underline' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242424',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, color: '#F5F5F5', fontSize: 14 },
  filterRow: { marginBottom: 20 },
  sectionTitle: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  goalCard: {
    width: '47%',
    backgroundColor: '#242424',
    borderRadius: 16,
    padding: 18,
    margin: '1.5%',
    borderWidth: 1,
    alignItems: 'center',
  },
  goalIcon: { fontSize: 32, marginBottom: 8 },
  goalLabel: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold', marginBottom: 4 },
  goalPrice: { color: '#A0A0A0', fontSize: 11 },
  customBanner: {
    backgroundColor: '#32CD3222',
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#32CD3244',
    alignItems: 'center',
  },
  customText: { color: '#32CD32', fontSize: 14, fontWeight: '600' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#242424',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  modalTitle: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  bullet: { flexDirection: 'row', marginBottom: 14, alignItems: 'flex-start' },
  bulletDot: { color: '#32CD32', fontSize: 16, fontWeight: 'bold', marginRight: 10, marginTop: 1 },
  bulletText: { color: '#F5F5F5', fontSize: 14, flex: 1, lineHeight: 20 },
  modalBtn: {
    backgroundColor: '#32CD32',
    borderRadius: 30,
    paddingVertical: 14,
    marginTop: 8,
    alignItems: 'center',
  },
  modalBtnText: { color: '#1A1A1A', fontSize: 15, fontWeight: 'bold' },
});
