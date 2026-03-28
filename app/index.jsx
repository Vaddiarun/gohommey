import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import Carousel from '../components/Carousel';
import PillarButton from '../components/PillarButton';
import AvatarCircle from '../components/AvatarCircle';
import { CAROUSEL_ITEMS } from '../src/data/mockData';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()}, Rahul! 👋</Text>
            <Text style={styles.location}>📍 Koramangala, Bengaluru</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/profile')} activeOpacity={0.8}>
            <AvatarCircle initials="R" color="#32CD32" size={44} fontSize={18} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search chefs or dishes..."
            placeholderTextColor="#A0A0A0"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Community Spotlight */}
        <Text style={styles.sectionTitle}>Community Spotlight</Text>
        <Carousel items={CAROUSEL_ITEMS} />

        {/* Pillars */}
        <Text style={styles.sectionTitle}>Explore GoHomeyy</Text>
        <PillarButton
          icon="🍱"
          title="GoHomeyy Daily"
          subtitle="Book fresh meals, cooked today"
          onPress={() => router.push('/daily')}
        />
        <PillarButton
          icon="⚡"
          title="GoHomeyy Fuel"
          subtitle="Weekly & monthly healthy meal plans"
          onPress={() => router.push('/fuel')}
        />
        <PillarButton
          icon="🎉"
          title="GoHomeyy Social"
          subtitle="Exclusive food events"
          badge="Coming Soon"
          disabled
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerLeft: { flex: 1 },
  greeting: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold' },
  location: { color: '#A0A0A0', fontSize: 13, marginTop: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242424',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, color: '#F5F5F5', fontSize: 14 },
  sectionTitle: {
    color: '#F5F5F5',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 14,
  },
});
