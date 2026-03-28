import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, Modal, TextInput, Animated, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';
import { ACTIVE_ORDERS, PAST_ORDERS } from '../src/data/mockData';

const TRACKER_STEPS = ['Confirmed', 'Preparing', 'Picked Up', 'Delivered'];

export default function MyOrdersScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Active');
  const [rateModal, setRateModal] = useState(false);
  const [ratingOrder, setRatingOrder] = useState(null);
  const [stars, setStars] = useState(0);
  const [review, setReview] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <Text style={styles.title}>My Orders 🧾</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={40} fontSize={16} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {['Active', 'Past'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {activeTab === 'Active' && ACTIVE_ORDERS.map(order => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <View>
                <Text style={styles.orderId}>Order {order.id}</Text>
                <Text style={styles.orderItem}>{order.item}</Text>
                <Text style={styles.orderChef}>{order.chefName}</Text>
              </View>
              <View style={[styles.statusBadge, order.type === 'fuel' && styles.fuelBadge]}>
                <Text style={styles.statusText}>{order.statusLabel}</Text>
              </View>
            </View>

            {order.type === 'daily' && order.currentStep !== null && (
              <View style={styles.tracker}>
                {TRACKER_STEPS.map((s, i) => (
                  <View key={i} style={styles.trackerItem}>
                    <View style={[styles.trackerDot, i <= order.currentStep && styles.trackerDotActive]} />
                    {i < TRACKER_STEPS.length - 1 && (
                      <View style={[styles.trackerLine, i < order.currentStep && styles.trackerLineDone]} />
                    )}
                    <Text style={[styles.trackerLabel, i <= order.currentStep && styles.trackerLabelActive]}>{s}</Text>
                  </View>
                ))}
              </View>
            )}

            {order.type === 'fuel' && (
              <View style={styles.fuelInfo}>
                <Text style={styles.fuelInfoText}>📅 Next delivery: {order.nextDelivery}</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '43%' }]} />
                </View>
                <Text style={styles.progressLabel}>3 of 7 days completed</Text>
              </View>
            )}
          </View>
        ))}

        {activeTab === 'Past' && PAST_ORDERS.map(order => (
          <View key={order.id} style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.orderId}>Order {order.id}</Text>
                <Text style={styles.orderItem}>{order.item}</Text>
                <Text style={styles.orderChef}>{order.chefName}</Text>
                <Text style={styles.orderDate}>{order.date}</Text>
              </View>
              <Text style={styles.orderPrice}>₹{order.price}</Text>
            </View>
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.reorderBtn}
                onPress={() => router.push('/daily')}
                activeOpacity={0.8}
              >
                <Text style={styles.reorderText}>🔄 Reorder</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.rateBtn, order.rated && styles.ratedBtn]}
                onPress={() => { setRatingOrder(order); setStars(order.rating || 0); setRateModal(true); }}
                activeOpacity={0.8}
              >
                <Text style={[styles.rateText, order.rated && styles.ratedText]}>
                  {order.rated ? `⭐ Rated ${order.rating}/5` : '⭐ Rate & Review'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Rating Modal */}
      <Modal visible={rateModal} transparent animationType="fade" onRequestClose={() => setRateModal(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Rate Your Order</Text>
            {ratingOrder && (
              <Text style={styles.modalSubtitle}>{ratingOrder.item} · {ratingOrder.chefName}</Text>
            )}
            <View style={styles.starsRow}>
              {[1,2,3,4,5].map(s => (
                <TouchableOpacity key={s} onPress={() => setStars(s)} style={styles.starBtn}>
                  <Text style={[styles.star, s <= stars && styles.starActive]}>★</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={styles.reviewInput}
              placeholder="Share your experience (optional)..."
              placeholderTextColor="#A0A0A0"
              value={review}
              onChangeText={setReview}
              multiline
              numberOfLines={3}
            />
            <GoButton
              title="Submit Review"
              onPress={() => { setRateModal(false); setStars(0); setReview(''); }}
              disabled={stars === 0}
            />
            <TouchableOpacity style={styles.skipBtn} onPress={() => setRateModal(false)}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8,
  },
  title: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold' },
  tabRow: {
    flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#2E2E2E',
    marginHorizontal: 20, marginBottom: 8,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#32CD32' },
  tabText: { color: '#A0A0A0', fontSize: 14 },
  activeTabText: { color: '#32CD32', fontWeight: 'bold' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  orderCard: {
    backgroundColor: '#242424', borderRadius: 16,
    padding: 16, marginBottom: 14, borderWidth: 1, borderColor: '#2E2E2E',
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  orderId: { color: '#A0A0A0', fontSize: 11 },
  orderItem: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold', marginTop: 2 },
  orderChef: { color: '#A0A0A0', fontSize: 12, marginTop: 2 },
  orderDate: { color: '#A0A0A0', fontSize: 11, marginTop: 3 },
  orderPrice: { color: '#32CD32', fontSize: 16, fontWeight: 'bold' },
  statusBadge: {
    backgroundColor: '#32CD3222', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start',
    borderWidth: 1, borderColor: '#32CD3244',
  },
  fuelBadge: { backgroundColor: '#4ECDC422', borderColor: '#4ECDC444' },
  statusText: { color: '#32CD32', fontSize: 11, fontWeight: '600' },
  tracker: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
  trackerItem: { flex: 1, alignItems: 'center' },
  trackerDot: {
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: '#2E2E2E', borderWidth: 2, borderColor: '#2E2E2E',
  },
  trackerDotActive: { backgroundColor: '#32CD32', borderColor: '#32CD32' },
  trackerLine: { position: 'absolute', top: 5, left: '50%', right: '-50%', height: 2, backgroundColor: '#2E2E2E' },
  trackerLineDone: { backgroundColor: '#32CD32' },
  trackerLabel: { color: '#A0A0A0', fontSize: 9, marginTop: 6, textAlign: 'center' },
  trackerLabelActive: { color: '#32CD32' },
  fuelInfo: { marginTop: 4 },
  fuelInfoText: { color: '#A0A0A0', fontSize: 13, marginBottom: 8 },
  progressBar: { height: 6, backgroundColor: '#2E2E2E', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#32CD32', borderRadius: 3 },
  progressLabel: { color: '#A0A0A0', fontSize: 11, marginTop: 5 },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  reorderBtn: {
    flex: 1, backgroundColor: '#1A1A1A', borderRadius: 10,
    paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#2E2E2E',
  },
  reorderText: { color: '#F5F5F5', fontSize: 13, fontWeight: '600' },
  rateBtn: {
    flex: 1, backgroundColor: '#32CD3222', borderRadius: 10,
    paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#32CD3244',
  },
  ratedBtn: { backgroundColor: '#2E2E2E', borderColor: '#2E2E2E' },
  rateText: { color: '#32CD32', fontSize: 13, fontWeight: '600' },
  ratedText: { color: '#A0A0A0' },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  modalCard: {
    backgroundColor: '#242424', borderRadius: 20,
    padding: 24, width: '100%', borderWidth: 1, borderColor: '#2E2E2E',
  },
  modalTitle: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 6 },
  modalSubtitle: { color: '#A0A0A0', fontSize: 13, textAlign: 'center', marginBottom: 18 },
  starsRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  starBtn: { padding: 6 },
  star: { fontSize: 36, color: '#2E2E2E' },
  starActive: { color: '#FF8C00' },
  reviewInput: {
    backgroundColor: '#1A1A1A', borderRadius: 12,
    borderWidth: 1, borderColor: '#2E2E2E',
    padding: 14, color: '#F5F5F5', fontSize: 14,
    marginBottom: 16, minHeight: 80, textAlignVertical: 'top',
  },
  skipBtn: { marginTop: 12, alignItems: 'center' },
  skipText: { color: '#A0A0A0', fontSize: 14 },
});
