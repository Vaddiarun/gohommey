import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';
import { FOLLOWING_FEED, CHEFS } from '../src/data/mockData';

export default function FollowingScreen() {
  const router = useRouter();
  const [followedChefs] = useState(CHEFS.filter(c => c.following).map(c => c.id));
  const feedToShow = FOLLOWING_FEED.filter(f => followedChefs.includes(f.chefId));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <Text style={styles.title}>Following ❤️</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={40} fontSize={16} />
        </TouchableOpacity>
      </View>

      {feedToShow.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🍽️</Text>
          <Text style={styles.emptyTitle}>No updates yet</Text>
          <Text style={styles.emptyDesc}>Follow chefs to see their updates here</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => router.push('/chefs')} activeOpacity={0.8}>
            <Text style={styles.browseBtnText}>Browse Chefs →</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          {feedToShow.map(item => (
            <View key={item.id} style={styles.feedCard}>
              <View style={styles.feedHeader}>
                <AvatarCircle initials={item.initials} color={item.avatarColor} size={40} fontSize={15} />
                <View style={styles.feedMeta}>
                  <Text style={styles.feedChef}>{item.chefName}</Text>
                  <Text style={styles.feedTime}>{item.timeAgo}</Text>
                </View>
              </View>
              <Text style={styles.feedPost}>{item.post}</Text>
              <TouchableOpacity
                style={styles.bookBtn}
                onPress={() => router.push('/daily')}
                activeOpacity={0.8}
              >
                <Text style={styles.bookBtnText}>Book Now →</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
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
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { color: '#F5F5F5', fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  emptyDesc: { color: '#A0A0A0', fontSize: 14, textAlign: 'center', marginBottom: 24 },
  browseBtn: {
    backgroundColor: '#32CD32', borderRadius: 30,
    paddingHorizontal: 28, paddingVertical: 13,
  },
  browseBtnText: { color: '#1A1A1A', fontSize: 15, fontWeight: 'bold' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  feedCard: {
    backgroundColor: '#242424', borderRadius: 16,
    padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#2E2E2E',
  },
  feedHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  feedMeta: { marginLeft: 10 },
  feedChef: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  feedTime: { color: '#A0A0A0', fontSize: 11, marginTop: 2 },
  feedPost: { color: '#F5F5F5', fontSize: 14, lineHeight: 21, marginBottom: 14 },
  bookBtn: {
    backgroundColor: '#32CD3222', borderRadius: 10, borderWidth: 1,
    borderColor: '#32CD3244', paddingVertical: 10, alignItems: 'center',
  },
  bookBtnText: { color: '#32CD32', fontSize: 13, fontWeight: '600' },
});
