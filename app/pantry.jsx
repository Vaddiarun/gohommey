import React, { useState } from 'react';
import {
  View, Text, ScrollView, TextInput, StyleSheet,
  SafeAreaView, FlatList, Modal, TouchableOpacity, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import FilterChip from '../components/FilterChip';
import ProductCard from '../components/ProductCard';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';
import { PANTRY_ITEMS } from '../src/data/mockData';

const FILTERS = ['All', 'Pickles', 'Sweets', 'Powders', 'Snacks'];
const DELIVERY_SLOTS = [
  'With tomorrow\'s Lunch Batch (1 PM)',
  'With tomorrow\'s Dinner Batch (7 PM)',
];

export default function PantryScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({});
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [deliverySlot, setDeliverySlot] = useState(0);

  const filtered = PANTRY_ITEMS.filter(p => {
    const matchFilter = activeFilter === 'All' || p.category === activeFilter.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = PANTRY_ITEMS.find(p => p.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const addToCart = (id) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart(prev => {
    const next = { ...prev, [id]: (prev[id] || 0) - 1 };
    if (next[id] <= 0) delete next[id];
    return next;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <Text style={styles.title}>The Chef's Pantry 🥫</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={40} fontSize={16} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search pantry items..."
          placeholderTextColor="#A0A0A0"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={{ paddingHorizontal: 20 }}>
        {FILTERS.map(f => (
          <FilterChip key={f} label={f} active={activeFilter === f} onPress={() => setActiveFilter(f)} />
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            quantity={cart[item.id] || 0}
            onAdd={() => addToCart(item.id)}
            onRemove={() => removeFromCart(item.id)}
          />
        )}
      />

      {totalItems > 0 && (
        <View style={styles.cartBar}>
          <View>
            <Text style={styles.cartItems}>{totalItems} item{totalItems > 1 ? 's' : ''} in cart</Text>
            <Text style={styles.cartTotal}>₹{totalPrice}</Text>
          </View>
          <TouchableOpacity style={styles.cartBtn} onPress={() => setCheckoutModal(true)}>
            <Text style={styles.cartBtnText}>Checkout →</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={checkoutModal} transparent animationType="slide" onRequestClose={() => setCheckoutModal(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>🛒 Cart Summary</Text>
            {Object.entries(cart).map(([id, qty]) => {
              const item = PANTRY_ITEMS.find(p => p.id === id);
              if (!item) return null;
              return (
                <View key={id} style={styles.cartItemRow}>
                  <Text style={styles.cartItemEmoji}>{item.emoji}</Text>
                  <Text style={styles.cartItemName} numberOfLines={1}>{item.name} ×{qty}</Text>
                  <Text style={styles.cartItemPrice}>₹{item.price * qty}</Text>
                </View>
              );
            })}
            <View style={styles.divider} />
            <Text style={styles.noteText}>⚠️ Pantry items cannot be mixed with hot food orders</Text>
            <Text style={styles.batchLabel}>Select Delivery Batch</Text>
            {DELIVERY_SLOTS.map((slot, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.slotOption, deliverySlot === i && styles.slotActive]}
                onPress={() => setDeliverySlot(i)}
              >
                <Text style={[styles.slotText, deliverySlot === i && styles.slotTextActive]}>{slot}</Text>
                {deliverySlot === i && <Text style={styles.slotCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>₹{totalPrice + 30 + 10}</Text>
            </View>
            <GoButton title={`Proceed to Pay ₹${totalPrice + 40}`} onPress={() => {
              setCheckoutModal(false);
              router.push({ pathname: '/checkout', params: { type: 'pantry', price: totalPrice } });
            }} />
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setCheckoutModal(false)}>
              <Text style={styles.cancelText}>Continue Shopping</Text>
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
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  title: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#242424', borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 12,
    marginHorizontal: 20, marginBottom: 12,
    borderWidth: 1, borderColor: '#2E2E2E',
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, color: '#F5F5F5', fontSize: 14 },
  filterRow: { marginBottom: 12 },
  grid: { paddingHorizontal: 15, paddingBottom: 100 },
  cartBar: {
    position: 'absolute', bottom: 80, left: 20, right: 20,
    backgroundColor: '#32CD32', borderRadius: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14,
    shadowColor: '#32CD32', shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  cartItems: { color: '#1A1A1A', fontSize: 12, fontWeight: '600' },
  cartTotal: { color: '#1A1A1A', fontSize: 18, fontWeight: 'bold' },
  cartBtn: { backgroundColor: '#1A1A1A', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 8 },
  cartBtnText: { color: '#32CD32', fontSize: 14, fontWeight: 'bold' },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#242424', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 24, paddingBottom: 40,
  },
  modalTitle: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  cartItemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cartItemEmoji: { fontSize: 20, marginRight: 10 },
  cartItemName: { flex: 1, color: '#F5F5F5', fontSize: 13 },
  cartItemPrice: { color: '#32CD32', fontSize: 14, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#2E2E2E', marginVertical: 14 },
  noteText: { color: '#FF8C00', fontSize: 12, marginBottom: 14, lineHeight: 18 },
  batchLabel: { color: '#A0A0A0', fontSize: 13, fontWeight: '600', marginBottom: 10 },
  slotOption: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#1A1A1A', borderRadius: 10, padding: 12,
    marginBottom: 8, borderWidth: 1, borderColor: '#2E2E2E',
  },
  slotActive: { borderColor: '#32CD32', backgroundColor: '#32CD3211' },
  slotText: { color: '#A0A0A0', fontSize: 13 },
  slotTextActive: { color: '#32CD32', fontWeight: '600' },
  slotCheck: { color: '#32CD32', fontSize: 16, fontWeight: 'bold' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 14 },
  totalLabel: { color: '#A0A0A0', fontSize: 14 },
  totalAmount: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold' },
  cancelBtn: { marginTop: 12, alignItems: 'center' },
  cancelText: { color: '#A0A0A0', fontSize: 14 },
});
