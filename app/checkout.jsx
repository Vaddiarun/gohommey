import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, Modal, Animated, StatusBar,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';
import { DAILY_MEALS, PANTRY_ITEMS } from '../src/data/mockData';

const PAYMENT_METHODS = ['UPI', 'Card', 'Cash'];

function generateOrderId() {
  return '#' + Math.floor(1000 + Math.random() * 9000);
}

export default function CheckoutScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { type, mealId, planName, price: paramPrice } = params;

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [address, setAddress] = useState('12, 3rd Cross, Koramangala 5th Block\nBengaluru, Karnataka 560095');
  const [confirmed, setConfirmed] = useState(false);
  const [orderId] = useState(generateOrderId());
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const meal = type === 'daily' ? DAILY_MEALS.find(m => m.id === mealId) : null;
  const itemName = meal ? meal.dishName : planName || 'Pantry Order';
  const chefName = meal ? meal.chefName : 'Chef Sunita';
  const basePrice = meal ? meal.price : parseInt(paramPrice) || 1499;
  const delivery = 30;
  const platformFee = 10;
  const total = basePrice + delivery + platformFee;

  const estimatedTime = type === 'fuel' ? 'Starts tomorrow' : '35–45 mins';

  useEffect(() => {
    if (confirmed) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }).start();
    }
  }, [confirmed]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Checkout</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Order Summary */}
        <Text style={styles.sectionLabel}>Order Summary</Text>
        <View style={styles.card}>
          <View style={styles.orderRow}>
            <View style={styles.orderIcon}>
              <Text style={styles.orderEmoji}>{type === 'daily' ? '🍱' : type === 'fuel' ? '⚡' : '🛒'}</Text>
            </View>
            <View style={styles.orderInfo}>
              <Text style={styles.orderItem}>{itemName}</Text>
              <Text style={styles.orderChef}>{chefName}</Text>
            </View>
            <Text style={styles.orderPrice}>₹{basePrice}</Text>
          </View>
        </View>

        {/* Delivery Address */}
        <Text style={styles.sectionLabel}>Delivery Address</Text>
        <View style={styles.card}>
          <View style={styles.addressRow}>
            <Text style={styles.addressIcon}>📍</Text>
            <Text style={styles.addressText}>{address}</Text>
            <TouchableOpacity>
              <Text style={styles.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment Methods */}
        <Text style={styles.sectionLabel}>Payment Method</Text>
        <View style={styles.card}>
          {PAYMENT_METHODS.map(method => (
            <TouchableOpacity
              key={method}
              style={styles.paymentOption}
              onPress={() => setPaymentMethod(method)}
              activeOpacity={0.8}
            >
              <View style={[styles.radio, paymentMethod === method && styles.radioActive]}>
                {paymentMethod === method && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.paymentIcon}>
                {method === 'UPI' ? '📱' : method === 'Card' ? '💳' : '💵'}
              </Text>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentLabel}>{method}</Text>
                <Text style={styles.paymentSubLabel}>
                  {method === 'UPI' ? 'rahul@okaxis' : method === 'Card' ? '**** **** **** 4242' : 'Pay on delivery'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price Breakdown */}
        <Text style={styles.sectionLabel}>Price Breakdown</Text>
        <View style={styles.card}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Subtotal</Text>
            <Text style={styles.priceValue}>₹{basePrice}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery</Text>
            <Text style={styles.priceValue}>₹{delivery}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Platform fee</Text>
            <Text style={styles.priceValue}>₹{platformFee}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <GoButton title={`Pay ₹${total}`} onPress={() => setConfirmed(true)} />
      </View>

      {/* Order Confirmed Modal */}
      <Modal visible={confirmed} transparent animationType="fade" onRequestClose={() => {}}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Animated.View style={[styles.checkCircle, { transform: [{ scale: scaleAnim }] }]}>
              <Text style={styles.checkmark}>✓</Text>
            </Animated.View>
            <Text style={styles.confirmedTitle}>Order Confirmed!</Text>
            <Text style={styles.confirmedSubtitle}>Your food is being prepared with love 🧑‍🍳</Text>

            <View style={styles.detailsBox}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Order ID</Text>
                <Text style={styles.detailValue}>{orderId}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Item</Text>
                <Text style={styles.detailValue} numberOfLines={1}>{itemName}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Estimated Time</Text>
                <Text style={styles.detailValue}>{estimatedTime}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Payment</Text>
                <Text style={styles.detailValue}>{paymentMethod} · ₹{total}</Text>
              </View>
            </View>

            <GoButton
              title="Track Order →"
              onPress={() => { setConfirmed(false); router.replace('/my-orders'); }}
              style={{ marginBottom: 10 }}
            />
            <TouchableOpacity onPress={() => { setConfirmed(false); router.replace('/'); }}>
              <Text style={styles.backHome}>Back to Home</Text>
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
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  backBtn: { marginRight: 12, padding: 4 },
  backArrow: { color: '#32CD32', fontSize: 30, lineHeight: 32 },
  title: { flex: 1, color: '#F5F5F5', fontSize: 20, fontWeight: 'bold' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 20 },
  sectionLabel: { color: '#A0A0A0', fontSize: 12, fontWeight: '600', marginBottom: 8, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  card: {
    backgroundColor: '#242424', borderRadius: 16,
    padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#2E2E2E',
  },
  orderRow: { flexDirection: 'row', alignItems: 'center' },
  orderIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#32CD3222', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  orderEmoji: { fontSize: 22 },
  orderInfo: { flex: 1 },
  orderItem: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold' },
  orderChef: { color: '#A0A0A0', fontSize: 12, marginTop: 3 },
  orderPrice: { color: '#32CD32', fontSize: 16, fontWeight: 'bold' },
  addressRow: { flexDirection: 'row', alignItems: 'flex-start' },
  addressIcon: { fontSize: 16, marginRight: 10, marginTop: 2 },
  addressText: { flex: 1, color: '#F5F5F5', fontSize: 13, lineHeight: 20 },
  editLink: { color: '#32CD32', fontSize: 13, marginLeft: 8 },
  paymentOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  radio: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: '#2E2E2E',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  radioActive: { borderColor: '#32CD32' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#32CD32' },
  paymentIcon: { fontSize: 20, marginRight: 12 },
  paymentInfo: {},
  paymentLabel: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  paymentSubLabel: { color: '#A0A0A0', fontSize: 11, marginTop: 2 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  priceLabel: { color: '#A0A0A0', fontSize: 13 },
  priceValue: { color: '#F5F5F5', fontSize: 13 },
  divider: { height: 1, backgroundColor: '#2E2E2E', marginVertical: 8 },
  totalLabel: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold' },
  totalValue: { color: '#32CD32', fontSize: 18, fontWeight: 'bold' },
  footer: { padding: 20, paddingBottom: 30, backgroundColor: '#1A1A1A' },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  modalCard: {
    backgroundColor: '#242424', borderRadius: 24,
    padding: 28, width: '100%', alignItems: 'center',
    borderWidth: 1, borderColor: '#2E2E2E',
  },
  checkCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#32CD32', alignItems: 'center', justifyContent: 'center',
    marginBottom: 20,
  },
  checkmark: { color: '#1A1A1A', fontSize: 36, fontWeight: 'bold' },
  confirmedTitle: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold', marginBottom: 6 },
  confirmedSubtitle: { color: '#A0A0A0', fontSize: 13, marginBottom: 20, textAlign: 'center' },
  detailsBox: {
    backgroundColor: '#1A1A1A', borderRadius: 14,
    padding: 16, width: '100%', marginBottom: 20,
  },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  detailLabel: { color: '#A0A0A0', fontSize: 12 },
  detailValue: { color: '#F5F5F5', fontSize: 13, fontWeight: '600', flex: 1, textAlign: 'right', marginLeft: 12 },
  backHome: { color: '#A0A0A0', fontSize: 14, marginTop: 4 },
});
