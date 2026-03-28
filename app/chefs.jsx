import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import ChefCard from '../components/ChefCard';
import AvatarCircle from '../components/AvatarCircle';
import { CHEFS } from '../src/data/mockData';

export default function ChefsScreen() {
  const router = useRouter();
  const [following, setFollowing] = useState(
    CHEFS.reduce((acc, c) => ({ ...acc, [c.id]: c.following }), {})
  );

  const toggleFollow = (id) => {
    setFollowing(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <Text style={styles.title}>Our Chefs 👨‍🍳</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={40} fontSize={16} />
        </TouchableOpacity>
      </View>

      {/* Join Banner */}
      <TouchableOpacity
        style={styles.joinBanner}
        onPress={() => router.push('/chef-application')}
        activeOpacity={0.8}
      >
        <Text style={styles.joinEmoji}>🍳</Text>
        <View style={styles.joinText}>
          <Text style={styles.joinTitle}>Love cooking?</Text>
          <Text style={styles.joinSubtitle}>Join our team of home chefs →</Text>
        </View>
        <Text style={styles.joinArrow}>›</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Chef Directory</Text>
        {CHEFS.map(chef => (
          <ChefCard
            key={chef.id}
            chef={chef}
            followed={following[chef.id]}
            onPress={() => router.push({ pathname: '/chef-profile', params: { chefId: chef.id } })}
            onFollowToggle={() => toggleFollow(chef.id)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  title: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold' },
  joinBanner: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#32CD3222', marginHorizontal: 20, borderRadius: 16,
    padding: 16, marginBottom: 8,
    borderWidth: 1, borderColor: '#32CD3244',
  },
  joinEmoji: { fontSize: 28, marginRight: 12 },
  joinText: { flex: 1 },
  joinTitle: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold' },
  joinSubtitle: { color: '#32CD32', fontSize: 13, marginTop: 2 },
  joinArrow: { color: '#32CD32', fontSize: 24 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionTitle: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold', marginVertical: 12 },
});
