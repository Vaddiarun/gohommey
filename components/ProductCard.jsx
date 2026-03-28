import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ product, quantity, onAdd, onRemove }) {
  return (
    <View style={styles.card}>
      <View style={[styles.imageBox, { backgroundColor: product.bgColor + '33' }]}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>
      <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
      <Text style={styles.subtitle}>{product.subtitle}</Text>
      <Text style={styles.chef}>{product.chefName}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Text style={styles.stock}>{product.stock} left</Text>
      </View>
      {quantity > 0 ? (
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={onRemove}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={onAdd}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.addBtn} onPress={onAdd} activeOpacity={0.8}>
          <Text style={styles.addText}>+ Add</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#242424',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2E2E2E',
    flex: 1,
    margin: 5,
  },
  imageBox: {
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emoji: { fontSize: 32 },
  name: {
    color: '#F5F5F5',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 11,
  },
  chef: {
    color: '#A0A0A0',
    fontSize: 11,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 8,
  },
  price: {
    color: '#32CD32',
    fontSize: 15,
    fontWeight: 'bold',
  },
  stock: {
    color: '#A0A0A0',
    fontSize: 11,
  },
  addBtn: {
    backgroundColor: '#32CD32',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
  },
  addText: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 13,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    paddingHorizontal: 4,
  },
  qtyBtn: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: '#32CD32',
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtyText: {
    color: '#F5F5F5',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
