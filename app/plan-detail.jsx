import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';
import BottomSheet from '../components/BottomSheet';
import { PLAN_DETAILS, CHEFS } from '../src/data/mockData';

const TIME_SLOTS = ['8–10 AM', '11 AM–2 PM', '6–8 PM'];
const DURATIONS = [
  { label: '3-Day Trial', price: 699 },
  { label: '1 Week', price: 1499 },
  { label: '1 Month', price: 4999 },
];

export default function PlanDetailScreen() {
  const router = useRouter();
  const { goalId } = useLocalSearchParams();
  const plan = PLAN_DETAILS[goalId] || PLAN_DETAILS['goal1'];
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedChef, setSelectedChef] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(null);
  const chefOptions = CHEFS.slice(0, 3);

  const canProceed = selectedSlot && selectedChef && selectedDuration;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{plan.icon} {plan.name}</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.description}>{plan.description}</Text>

        {/* Pricing */}
        <View style={styles.priceRow}>
          <View style={styles.priceCard}>
            <Text style={styles.priceAmount}>₹{plan.weeklyPrice}</Text>
            <Text style={styles.priceLabel}>per week</Text>
          </View>
          <View style={[styles.priceCard, styles.priceCardAccent]}>
            <Text style={[styles.priceAmount, styles.priceAccentText]}>₹{plan.monthlyPrice}</Text>
            <Text style={[styles.priceLabel, { color: '#1A1A1A' }]}>per month</Text>
          </View>
        </View>

        {/* 7-day menu */}
        <Text style={styles.sectionTitle}>7-Day Sample Menu</Text>
        {plan.weeklyMenu.map((item, i) => (
          <View key={i} style={styles.menuItem}>
            <View style={styles.dayBadge}>
              <Text style={styles.dayText}>{item.day}</Text>
            </View>
            <Text style={styles.mealText}>{item.meal}</Text>
          </View>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>

      <View style={styles.footer}>
        <GoButton title="Choose Your Time & Chef" onPress={() => setSheetOpen(true)} />
      </View>

      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} title="Customize Your Plan">
        {/* Step 1: Time Slot */}
        <Text style={styles.stepLabel}>Step 1 — Select Time Slot</Text>
        <View style={styles.optionRow}>
          {TIME_SLOTS.map(slot => (
            <TouchableOpacity
              key={slot}
              style={[styles.optionChip, selectedSlot === slot && styles.optionChipActive]}
              onPress={() => setSelectedSlot(slot)}
            >
              <Text style={[styles.optionText, selectedSlot === slot && styles.optionTextActive]}>{slot}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Step 2: Chef */}
        <Text style={styles.stepLabel}>Step 2 — Select Chef</Text>
        {chefOptions.map(chef => (
          <TouchableOpacity
            key={chef.id}
            style={[styles.chefOption, selectedChef === chef.id && styles.chefOptionActive]}
            onPress={() => setSelectedChef(chef.id)}
          >
            <AvatarCircle initials={chef.initials} color={chef.avatarColor} size={36} fontSize={13} />
            <View style={styles.chefInfo}>
              <Text style={styles.chefName}>{chef.name}</Text>
              <Text style={styles.chefSpecialty}>{chef.specialty}</Text>
            </View>
            {selectedChef === chef.id && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
        ))}

        {/* Step 3: Duration */}
        <Text style={styles.stepLabel}>Step 3 — Select Duration</Text>
        {DURATIONS.map(d => (
          <TouchableOpacity
            key={d.label}
            style={[styles.durationOption, selectedDuration === d.label && styles.durationActive]}
            onPress={() => setSelectedDuration(d.label)}
          >
            <Text style={[styles.durationLabel, selectedDuration === d.label && styles.durationLabelActive]}>{d.label}</Text>
            <Text style={[styles.durationPrice, selectedDuration === d.label && { color: '#1A1A1A' }]}>₹{d.price}</Text>
          </TouchableOpacity>
        ))}

        <GoButton
          title="Confirm & Pay"
          disabled={!canProceed}
          onPress={() => {
            setSheetOpen(false);
            const price = DURATIONS.find(d => d.label === selectedDuration)?.price || 1499;
            router.push({ pathname: '/checkout', params: { type: 'fuel', planName: plan.name, price } });
          }}
          style={{ marginTop: 20 }}
        />
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  backBtn: { marginRight: 12, padding: 4 },
  backArrow: { color: '#32CD32', fontSize: 30, lineHeight: 32 },
  title: { flex: 1, color: '#F5F5F5', fontSize: 20, fontWeight: 'bold' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 20 },
  description: { color: '#A0A0A0', fontSize: 14, lineHeight: 22, marginBottom: 20 },
  priceRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  priceCard: {
    flex: 1, backgroundColor: '#242424', borderRadius: 14,
    padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#2E2E2E',
  },
  priceCardAccent: { backgroundColor: '#32CD32', borderColor: '#32CD32' },
  priceAmount: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold' },
  priceAccentText: { color: '#1A1A1A' },
  priceLabel: { color: '#A0A0A0', fontSize: 12, marginTop: 4 },
  sectionTitle: { color: '#F5F5F5', fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  menuItem: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: '#242424', borderRadius: 12, padding: 12,
    marginBottom: 8, borderWidth: 1, borderColor: '#2E2E2E',
  },
  dayBadge: {
    backgroundColor: '#32CD3222', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4, marginRight: 12, alignSelf: 'flex-start',
  },
  dayText: { color: '#32CD32', fontSize: 12, fontWeight: 'bold' },
  mealText: { flex: 1, color: '#F5F5F5', fontSize: 13, lineHeight: 19 },
  footer: { padding: 20, paddingBottom: 30, backgroundColor: '#1A1A1A' },
  stepLabel: { color: '#A0A0A0', fontSize: 13, fontWeight: '600', marginBottom: 10, marginTop: 4 },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  optionChip: {
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12,
    backgroundColor: '#1A1A1A', borderWidth: 1, borderColor: '#2E2E2E',
  },
  optionChipActive: { backgroundColor: '#32CD32', borderColor: '#32CD32' },
  optionText: { color: '#A0A0A0', fontSize: 13 },
  optionTextActive: { color: '#1A1A1A', fontWeight: 'bold' },
  chefOption: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#1A1A1A', borderRadius: 12, padding: 12,
    marginBottom: 8, borderWidth: 1, borderColor: '#2E2E2E',
  },
  chefOptionActive: { borderColor: '#32CD32', backgroundColor: '#32CD3211' },
  chefInfo: { flex: 1, marginLeft: 10 },
  chefName: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  chefSpecialty: { color: '#A0A0A0', fontSize: 12, marginTop: 2 },
  checkmark: { color: '#32CD32', fontSize: 18, fontWeight: 'bold' },
  durationOption: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#1A1A1A', borderRadius: 12, padding: 14,
    marginBottom: 8, borderWidth: 1, borderColor: '#2E2E2E',
  },
  durationActive: { backgroundColor: '#32CD32', borderColor: '#32CD32' },
  durationLabel: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  durationLabelActive: { color: '#1A1A1A' },
  durationPrice: { color: '#32CD32', fontSize: 16, fontWeight: 'bold' },
});
