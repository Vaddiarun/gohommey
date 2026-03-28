import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, Modal, Switch, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';

const FAQ_ITEMS = [
  { q: 'How do I cancel an order?', a: 'You can cancel an order within 5 minutes of placing it. Go to My Orders → Active → tap your order → Cancel Order.' },
  { q: 'What is the delivery time?', a: 'GoHomeyy Daily orders are delivered within 30–50 minutes. Fuel plan deliveries are scheduled based on your chosen time slot.' },
  { q: 'Can I schedule orders in advance?', a: 'Yes! GoHomeyy Fuel plans let you schedule weekly or monthly meal deliveries in advance with your preferred chef and time slot.' },
  { q: 'How is the food kept safe and hygienic?', a: 'All our chefs undergo a kitchen audit before onboarding. Meals are packed in food-grade containers and delivered within 30 minutes of preparation.' },
  { q: 'How do I become a chef on GoHomeyy?', a: 'Tap the "Chefs" tab and then "Love cooking? Join our team →" to start a 4-step application process including a kitchen audit.' },
];

const ADDRESSES = [
  { id: 'a1', label: 'Home', address: '12, 3rd Cross, Koramangala 5th Block\nBengaluru, Karnataka 560095' },
  { id: 'a2', label: 'Office', address: '91springboard, Hosur Road\nBengaluru, Karnataka 560068' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const [logoutModal, setLogoutModal] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode] = useState(true);

  const menuItems = [
    { id: 'payments', icon: '💳', label: 'Payment Methods' },
    { id: 'addresses', icon: '📍', label: 'Saved Addresses' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
    { id: 'help', icon: '❓', label: 'Help & Support' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />

      {activeSection === null && (
        <>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Profile</Text>
            <View style={{ width: 36 }} />
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
            {/* User Card */}
            <View style={styles.userCard}>
              <AvatarCircle initials="R" color="#32CD32" size={72} fontSize={28} />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>Rahul Sharma</Text>
                <Text style={styles.userPhone}>+91 98765 43210</Text>
                <Text style={styles.userEmail}>rahul@example.com</Text>
              </View>
            </View>

            {/* Menu */}
            <View style={styles.menuCard}>
              {menuItems.map((item, i) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.menuItem, i < menuItems.length - 1 && styles.menuItemBorder]}
                  onPress={() => setActiveSection(item.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={styles.menuArrow}>›</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Logout */}
            <TouchableOpacity style={styles.logoutBtn} onPress={() => setLogoutModal(true)} activeOpacity={0.8}>
              <Text style={styles.logoutIcon}>🚪</Text>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <Text style={styles.version}>GoHomeyy v1.0.0 · Made with ❤️ in India</Text>
          </ScrollView>
        </>
      )}

      {/* Payment Methods Section */}
      {activeSection === 'payments' && (
        <View style={styles.safe}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setActiveSection(null)} style={styles.backBtn}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Payment Methods</Text>
            <View style={{ width: 36 }} />
          </View>
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.payCard}>
              <Text style={styles.payIcon}>📱</Text>
              <View style={styles.payInfo}>
                <Text style={styles.payLabel}>UPI</Text>
                <Text style={styles.payValue}>rahul@okaxis</Text>
              </View>
              <View style={styles.defaultBadge}><Text style={styles.defaultText}>Default</Text></View>
            </View>
            <View style={styles.payCard}>
              <Text style={styles.payIcon}>💳</Text>
              <View style={styles.payInfo}>
                <Text style={styles.payLabel}>Visa Card</Text>
                <Text style={styles.payValue}>**** **** **** 4242</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.addNewBtn} activeOpacity={0.8}>
              <Text style={styles.addNewText}>+ Add Payment Method</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}

      {/* Addresses Section */}
      {activeSection === 'addresses' && (
        <View style={styles.safe}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setActiveSection(null)} style={styles.backBtn}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Saved Addresses</Text>
            <View style={{ width: 36 }} />
          </View>
          <ScrollView contentContainerStyle={styles.content}>
            {ADDRESSES.map(addr => (
              <View key={addr.id} style={styles.addressCard}>
                <Text style={styles.addressLabel}>{addr.label === 'Home' ? '🏠' : '🏢'} {addr.label}</Text>
                <Text style={styles.addressText}>{addr.address}</Text>
                <TouchableOpacity>
                  <Text style={styles.editLink}>Edit</Text>
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.addNewBtn} activeOpacity={0.8}>
              <Text style={styles.addNewText}>+ Add New Address</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}

      {/* Settings Section */}
      {activeSection === 'settings' && (
        <View style={styles.safe}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setActiveSection(null)} style={styles.backBtn}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Settings</Text>
            <View style={{ width: 36 }} />
          </View>
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.menuCard}>
              <View style={[styles.menuItem, styles.menuItemBorder]}>
                <Text style={styles.menuIcon}>🔔</Text>
                <Text style={styles.menuLabel}>Notifications</Text>
                <Switch
                  value={notifEnabled}
                  onValueChange={setNotifEnabled}
                  trackColor={{ false: '#2E2E2E', true: '#32CD32' }}
                  thumbColor={notifEnabled ? '#F5F5F5' : '#A0A0A0'}
                />
              </View>
              <View style={[styles.menuItem, styles.menuItemBorder]}>
                <Text style={styles.menuIcon}>🌙</Text>
                <Text style={styles.menuLabel}>Dark Mode</Text>
                <Switch
                  value={darkMode}
                  onValueChange={() => {}}
                  trackColor={{ false: '#2E2E2E', true: '#32CD32' }}
                  thumbColor="#F5F5F5"
                />
              </View>
              <View style={styles.menuItem}>
                <Text style={styles.menuIcon}>🌐</Text>
                <Text style={styles.menuLabel}>Language</Text>
                <Text style={styles.menuValue}>English</Text>
              </View>
            </View>
          </ScrollView>
        </View>
      )}

      {/* Help Section */}
      {activeSection === 'help' && (
        <View style={styles.safe}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setActiveSection(null)} style={styles.backBtn}>
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Help & Support</Text>
            <View style={{ width: 36 }} />
          </View>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
            {FAQ_ITEMS.map((faq, i) => (
              <TouchableOpacity
                key={i}
                style={styles.faqItem}
                onPress={() => setExpandedFaq(expandedFaq === i ? null : i)}
                activeOpacity={0.8}
              >
                <View style={styles.faqHeader}>
                  <Text style={styles.faqQ}>{faq.q}</Text>
                  <Text style={styles.faqArrow}>{expandedFaq === i ? '▲' : '▼'}</Text>
                </View>
                {expandedFaq === i && (
                  <Text style={styles.faqA}>{faq.a}</Text>
                )}
              </TouchableOpacity>
            ))}
            <View style={styles.supportCard}>
              <Text style={styles.supportTitle}>Still need help?</Text>
              <TouchableOpacity style={styles.supportBtn} activeOpacity={0.8}>
                <Text style={styles.supportBtnText}>💬 Chat with Support</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.supportBtn, styles.supportBtnSecondary]} activeOpacity={0.8}>
                <Text style={styles.supportBtnSecText}>📞 Call Us: 1800-XXX-XXXX</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      )}

      {/* Logout Modal */}
      <Modal visible={logoutModal} transparent animationType="fade" onRequestClose={() => setLogoutModal(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalEmoji}>🚪</Text>
            <Text style={styles.modalTitle}>Log out?</Text>
            <Text style={styles.modalDesc}>Are you sure you want to log out of GoHomeyy?</Text>
            <TouchableOpacity
              style={styles.logoutConfirmBtn}
              onPress={() => setLogoutModal(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.logoutConfirmText}>Yes, Log Out</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setLogoutModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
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
  content: { padding: 20, paddingBottom: 40 },
  userCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#242424', borderRadius: 20,
    padding: 20, marginBottom: 20, borderWidth: 1, borderColor: '#2E2E2E',
  },
  userInfo: { marginLeft: 16 },
  userName: { color: '#F5F5F5', fontSize: 20, fontWeight: 'bold' },
  userPhone: { color: '#A0A0A0', fontSize: 13, marginTop: 4 },
  userEmail: { color: '#A0A0A0', fontSize: 13, marginTop: 2 },
  menuCard: {
    backgroundColor: '#242424', borderRadius: 16,
    marginBottom: 16, borderWidth: 1, borderColor: '#2E2E2E', overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 16,
  },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: '#2E2E2E' },
  menuIcon: { fontSize: 20, marginRight: 14, width: 28, textAlign: 'center' },
  menuLabel: { flex: 1, color: '#F5F5F5', fontSize: 15 },
  menuArrow: { color: '#A0A0A0', fontSize: 20 },
  menuValue: { color: '#A0A0A0', fontSize: 14 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FF444411', borderRadius: 16,
    padding: 16, marginBottom: 24, borderWidth: 1, borderColor: '#FF444422',
  },
  logoutIcon: { fontSize: 20, marginRight: 14, width: 28, textAlign: 'center' },
  logoutText: { color: '#FF4444', fontSize: 15, fontWeight: '600' },
  version: { color: '#A0A0A0', fontSize: 12, textAlign: 'center' },
  payCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#242424', borderRadius: 14, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: '#2E2E2E',
  },
  payIcon: { fontSize: 24, marginRight: 14 },
  payInfo: { flex: 1 },
  payLabel: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  payValue: { color: '#A0A0A0', fontSize: 12, marginTop: 2 },
  defaultBadge: { backgroundColor: '#32CD3222', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  defaultText: { color: '#32CD32', fontSize: 11, fontWeight: 'bold' },
  addNewBtn: {
    borderWidth: 1, borderColor: '#32CD3244', borderStyle: 'dashed',
    borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 4,
  },
  addNewText: { color: '#32CD32', fontSize: 14, fontWeight: '600' },
  addressCard: {
    backgroundColor: '#242424', borderRadius: 14, padding: 16,
    marginBottom: 10, borderWidth: 1, borderColor: '#2E2E2E',
  },
  addressLabel: { color: '#F5F5F5', fontSize: 14, fontWeight: 'bold', marginBottom: 6 },
  addressText: { color: '#A0A0A0', fontSize: 13, lineHeight: 20 },
  editLink: { color: '#32CD32', fontSize: 13, marginTop: 8 },
  faqTitle: { color: '#F5F5F5', fontSize: 16, fontWeight: 'bold', marginBottom: 14 },
  faqItem: {
    backgroundColor: '#242424', borderRadius: 14, padding: 16,
    marginBottom: 8, borderWidth: 1, borderColor: '#2E2E2E',
  },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  faqQ: { color: '#F5F5F5', fontSize: 14, fontWeight: '600', flex: 1, marginRight: 10, lineHeight: 20 },
  faqArrow: { color: '#A0A0A0', fontSize: 12 },
  faqA: { color: '#A0A0A0', fontSize: 13, lineHeight: 20, marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#2E2E2E' },
  supportCard: {
    backgroundColor: '#242424', borderRadius: 14, padding: 16,
    marginTop: 8, borderWidth: 1, borderColor: '#2E2E2E',
  },
  supportTitle: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  supportBtn: { backgroundColor: '#32CD32', borderRadius: 12, padding: 14, alignItems: 'center', marginBottom: 10 },
  supportBtnText: { color: '#1A1A1A', fontSize: 14, fontWeight: 'bold' },
  supportBtnSecondary: { backgroundColor: '#242424', borderWidth: 1, borderColor: '#2E2E2E' },
  supportBtnSecText: { color: '#F5F5F5', fontSize: 14 },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  modalCard: {
    backgroundColor: '#242424', borderRadius: 20, padding: 28,
    width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#2E2E2E',
  },
  modalEmoji: { fontSize: 40, marginBottom: 12 },
  modalTitle: { color: '#F5F5F5', fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  modalDesc: { color: '#A0A0A0', fontSize: 14, textAlign: 'center', marginBottom: 24 },
  logoutConfirmBtn: {
    backgroundColor: '#FF4444', borderRadius: 30, paddingVertical: 14,
    paddingHorizontal: 40, width: '100%', alignItems: 'center', marginBottom: 10,
  },
  logoutConfirmText: { color: '#F5F5F5', fontSize: 15, fontWeight: 'bold' },
  cancelBtn: { paddingVertical: 10 },
  cancelText: { color: '#A0A0A0', fontSize: 14 },
});
