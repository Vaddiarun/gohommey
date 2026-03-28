import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, Modal, Animated, StatusBar,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';
import { CHEFS, DAILY_MEALS, PANTRY_ITEMS, GALLERY_EMOJIS, FUEL_GOALS } from '../src/data/mockData';

export default function ChefProfileScreen() {
  const router = useRouter();
  const { chefId } = useLocalSearchParams();
  const chef = CHEFS.find(c => c.id === chefId) || CHEFS[0];
  const [activeTab, setActiveTab] = useState('Daily Menu');
  const [following, setFollowing] = useState(chef.following);
  const [galleryModal, setGalleryModal] = useState(false);
  const [selectedTile, setSelectedTile] = useState(null);
  const [toast, setToast] = useState(false);

  const chefMeals = DAILY_MEALS.filter(m => m.chefId === chef.id);
  const chefPantry = PANTRY_ITEMS.filter(p => p.chefId === chef.id);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const TABS = ['Daily Menu', 'Fuel Plans', 'Pantry'];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <LinearGradient
          colors={[chef.avatarColor + 'BB', '#1A1A1A']}
          style={styles.heroBanner}
        >
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/profile')} style={styles.avatarBtn}>
            <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
          </TouchableOpacity>
        </LinearGradient>

        {/* Chef Info */}
        <View style={styles.chefInfoContainer}>
          <View style={styles.chefInfoRow}>
            <AvatarCircle initials={chef.initials} color={chef.avatarColor} size={72} fontSize={26} />
            <View style={styles.chefTextBlock}>
              <Text style={styles.chefName}>{chef.name}</Text>
              <Text style={styles.chefSpec}>{chef.specialty}</Text>
              <Text style={styles.chefStats}>⭐ {chef.rating} · {chef.totalOrders} orders</Text>
            </View>
          </View>
          <Text style={styles.chefBio}>{chef.bio}</Text>
          <TouchableOpacity
            style={[styles.followBtn, following && styles.followingBtn]}
            onPress={() => setFollowing(!following)}
            activeOpacity={0.8}
          >
            <Text style={[styles.followText, following && styles.followingText]}>
              {following ? '✓ Following' : '+ Follow'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tabContent}>
          {activeTab === 'Daily Menu' && (
            chefMeals.length > 0 ? chefMeals.map(meal => (
              <TouchableOpacity
                key={meal.id}
                style={styles.menuItem}
                onPress={() => router.push({ pathname: '/checkout', params: { mealId: meal.id, type: 'daily' } })}
              >
                <View style={styles.menuLeft}>
                  <Text style={styles.menuDish}>{meal.dishName}</Text>
                  <Text style={styles.menuDesc}>{meal.description}</Text>
                </View>
                <Text style={styles.menuPrice}>₹{meal.price}</Text>
              </TouchableOpacity>
            )) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No daily meals today from {chef.name}</Text>
              </View>
            )
          )}

          {activeTab === 'Fuel Plans' && (
            FUEL_GOALS.slice(0, 2).map(goal => (
              <TouchableOpacity
                key={goal.id}
                style={styles.menuItem}
                onPress={() => router.push({ pathname: '/plan-detail', params: { goalId: goal.id } })}
              >
                <View style={styles.menuLeft}>
                  <Text style={styles.menuDish}>{goal.icon} {goal.label} Plan</Text>
                  <Text style={styles.menuDesc}>Weekly subscription available</Text>
                </View>
                <Text style={styles.menuPrice}>₹{goal.price}/wk</Text>
              </TouchableOpacity>
            ))
          )}

          {activeTab === 'Pantry' && (
            <View style={styles.pantryGrid}>
              {chefPantry.length > 0 ? chefPantry.map(p => (
                <View key={p.id} style={styles.pantryItem}>
                  <View style={[styles.pantryImage, { backgroundColor: p.bgColor + '33' }]}>
                    <Text style={{ fontSize: 28 }}>{p.emoji}</Text>
                  </View>
                  <Text style={styles.pantryName} numberOfLines={2}>{p.name}</Text>
                  <Text style={styles.pantryPrice}>₹{p.price}</Text>
                </View>
              )) : (
                <Text style={styles.emptyText}>No pantry items from {chef.name}</Text>
              )}
            </View>
          )}
        </View>

        {/* Photo Gallery */}
        <View style={styles.gallerySection}>
          <Text style={styles.galleryTitle}>Photo Gallery</Text>
          <View style={styles.galleryGrid}>
            {GALLERY_EMOJIS.map((emoji, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.galleryTile, { backgroundColor: chef.avatarColor + '22' }]}
                onPress={() => { setSelectedTile(i); setGalleryModal(true); }}
                activeOpacity={0.8}
              >
                <Text style={styles.galleryEmoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Gallery Modal */}
      <Modal visible={galleryModal} transparent animationType="fade" onRequestClose={() => setGalleryModal(false)}>
        <View style={styles.galleryModalBackdrop}>
          <View style={styles.galleryModalCard}>
            <Text style={styles.galleryModalEmoji}>{GALLERY_EMOJIS[selectedTile]}</Text>
            <Text style={styles.galleryModalChef}>{chef.name}</Text>
            <View style={styles.galleryBtnRow}>
              <TouchableOpacity style={styles.galleryActionBtn} onPress={() => setGalleryModal(false)}>
                <Text style={styles.galleryActionText}>❤️ Like</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.galleryActionBtn, styles.suggestBtn]}
                onPress={() => { setGalleryModal(false); showToast(); }}
              >
                <Text style={styles.suggestBtnText}>🙏 Suggest for Tomorrow</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => setGalleryModal(false)} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Toast */}
      {toast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>✅ Suggestion sent to Chef!</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  heroBanner: { height: 160, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 20, paddingTop: 16 },
  backBtn: { padding: 4 },
  backArrow: { color: '#F5F5F5', fontSize: 30, lineHeight: 32 },
  avatarBtn: {},
  chefInfoContainer: { padding: 20 },
  chefInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  chefTextBlock: { flex: 1, marginLeft: 14 },
  chefName: { color: '#F5F5F5', fontSize: 20, fontWeight: 'bold' },
  chefSpec: { color: '#A0A0A0', fontSize: 13, marginTop: 3 },
  chefStats: { color: '#A0A0A0', fontSize: 12, marginTop: 4 },
  chefBio: { color: '#A0A0A0', fontSize: 13, lineHeight: 19, marginBottom: 14 },
  followBtn: {
    borderWidth: 1, borderColor: '#32CD32', borderRadius: 30,
    paddingVertical: 10, paddingHorizontal: 24, alignSelf: 'flex-start',
  },
  followingBtn: { backgroundColor: '#32CD3222' },
  followText: { color: '#32CD32', fontSize: 14, fontWeight: '600' },
  followingText: { color: '#32CD32' },
  tabRow: {
    flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#2E2E2E',
    marginHorizontal: 20,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#32CD32' },
  tabText: { color: '#A0A0A0', fontSize: 13 },
  activeTabText: { color: '#32CD32', fontWeight: 'bold' },
  tabContent: { padding: 20, minHeight: 120 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#242424', borderRadius: 12, padding: 14, marginBottom: 8,
    borderWidth: 1, borderColor: '#2E2E2E',
  },
  menuLeft: { flex: 1, marginRight: 12 },
  menuDish: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  menuDesc: { color: '#A0A0A0', fontSize: 12, marginTop: 3 },
  menuPrice: { color: '#32CD32', fontSize: 15, fontWeight: 'bold' },
  emptyState: { alignItems: 'center', paddingVertical: 20 },
  emptyText: { color: '#A0A0A0', fontSize: 13 },
  pantryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pantryItem: { width: '30%', alignItems: 'center' },
  pantryImage: { width: '100%', aspectRatio: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  pantryName: { color: '#F5F5F5', fontSize: 11, textAlign: 'center' },
  pantryPrice: { color: '#32CD32', fontSize: 12, fontWeight: 'bold', marginTop: 2 },
  gallerySection: { padding: 20 },
  galleryTitle: { color: '#F5F5F5', fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  galleryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  galleryTile: { width: '31.5%', aspectRatio: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  galleryEmoji: { fontSize: 28 },
  galleryModalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 30 },
  galleryModalCard: { backgroundColor: '#242424', borderRadius: 20, padding: 28, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#2E2E2E' },
  galleryModalEmoji: { fontSize: 72, marginBottom: 12 },
  galleryModalChef: { color: '#A0A0A0', fontSize: 13, marginBottom: 20 },
  galleryBtnRow: { flexDirection: 'row', gap: 10, marginBottom: 16, width: '100%' },
  galleryActionBtn: { flex: 1, backgroundColor: '#1A1A1A', borderRadius: 12, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: '#2E2E2E' },
  galleryActionText: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  suggestBtn: { backgroundColor: '#32CD3222', borderColor: '#32CD32' },
  suggestBtnText: { color: '#32CD32', fontSize: 13, fontWeight: '600' },
  closeBtn: { paddingVertical: 8 },
  closeBtnText: { color: '#A0A0A0', fontSize: 14 },
  toast: {
    position: 'absolute', bottom: 100, left: 30, right: 30,
    backgroundColor: '#32CD32', borderRadius: 12, padding: 14, alignItems: 'center',
  },
  toastText: { color: '#1A1A1A', fontSize: 14, fontWeight: 'bold' },
});
