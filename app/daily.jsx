import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, Alert, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import MealCard from '../components/MealCard';
import FilterChip from '../components/FilterChip';
import AvatarCircle from '../components/AvatarCircle';
import { DAILY_MEALS } from '../src/data/mockData';

function getMealTime() {
  const h = new Date().getHours();
  if (h < 11) return "What's for Breakfast?";
  if (h < 16) return "What's for Lunch?";
  return "What's for Dinner?";
}

const FILTERS = ['All', '🌱 Veg', '🍗 Non-Veg'];

export default function DailyScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = DAILY_MEALS.filter(m => {
    if (activeFilter === 'All') return true;
    if (activeFilter === '🌱 Veg') return m.type === 'veg';
    if (activeFilter === '🍗 Non-Veg') return m.type === 'non-veg';
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{getMealTime()}</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {FILTERS.map(f => (
            <FilterChip
              key={f}
              label={f}
              active={activeFilter === f}
              onPress={() => setActiveFilter(f)}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {filtered.map(meal => (
          <MealCard
            key={meal.id}
            meal={meal}
            onPress={() => router.push({ pathname: '/checkout', params: { mealId: meal.id, type: 'daily' } })}
            onNotify={() => Alert.alert('Reminder Set!', `We'll notify you when ${meal.chefName} is back.`)}
          />
        ))}
      </ScrollView>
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
  filterRow: { paddingHorizontal: 20, marginBottom: 12 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
});
