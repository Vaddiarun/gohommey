import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  SafeAreaView, Modal, Alert, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';
import { CHEFS } from '../src/data/mockData';

export default function CustomPlanScreen() {
  const router = useRouter();
  const [selectedChef, setSelectedChef] = useState(null);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Custom Plan</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Option A */}
        <View style={styles.card}>
          <View style={styles.optionHeader}>
            <View style={styles.optionBadge}><Text style={styles.optionBadgeText}>Option A</Text></View>
            <Text style={styles.cardTitle}>I have a plan</Text>
          </View>
          <Text style={styles.cardDesc}>Upload your existing diet plan PDF and we'll match you with a chef.</Text>

          <TouchableOpacity
            style={[styles.uploadBtn, fileUploaded && styles.uploadedBtn]}
            onPress={() => setFileUploaded(!fileUploaded)}
            activeOpacity={0.8}
          >
            <Text style={styles.uploadIcon}>{fileUploaded ? '✅' : '📎'}</Text>
            <Text style={[styles.uploadText, fileUploaded && styles.uploadedText]}>
              {fileUploaded ? 'diet_plan.pdf — Uploaded' : 'Upload PDF / Click to browse'}
            </Text>
          </TouchableOpacity>

          {/* Chef Dropdown */}
          <Text style={styles.fieldLabel}>Select a Pro-Chef</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setDropdownOpen(!dropdownOpen)}
            activeOpacity={0.8}
          >
            <Text style={selectedChef ? styles.dropdownSelected : styles.dropdownPlaceholder}>
              {selectedChef ? CHEFS.find(c => c.id === selectedChef)?.name : 'Choose a chef...'}
            </Text>
            <Text style={styles.dropdownArrow}>{dropdownOpen ? '▲' : '▼'}</Text>
          </TouchableOpacity>
          {dropdownOpen && (
            <View style={styles.dropdownList}>
              {CHEFS.map(chef => (
                <TouchableOpacity
                  key={chef.id}
                  style={styles.dropdownItem}
                  onPress={() => { setSelectedChef(chef.id); setDropdownOpen(false); }}
                >
                  <AvatarCircle initials={chef.initials} color={chef.avatarColor} size={30} fontSize={11} />
                  <Text style={styles.dropdownItemText}>{chef.name}</Text>
                  <Text style={styles.dropdownItemSpec}>{chef.specialty}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <GoButton
            title="Request Custom Quote"
            disabled={!fileUploaded || !selectedChef}
            onPress={() => Alert.alert('Request Sent!', 'Your chef will review your plan and send a quote within 4 hours.')}
            style={{ marginTop: 16 }}
          />
        </View>

        {/* Option B */}
        <View style={styles.card}>
          <View style={styles.optionHeader}>
            <View style={[styles.optionBadge, styles.optionBadgeB]}><Text style={styles.optionBadgeText}>Option B</Text></View>
            <Text style={styles.cardTitle}>I need a plan</Text>
          </View>
          <Text style={styles.cardDesc}>Let our expert nutritionist create a custom meal plan tailored to your goals and lifestyle.</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>What you get:</Text>
            <Text style={styles.infoItem}>🥗 Personalized 4-week meal plan</Text>
            <Text style={styles.infoItem}>📞 1-on-1 nutritionist call (30 min)</Text>
            <Text style={styles.infoItem}>📊 Body composition analysis</Text>
            <Text style={styles.infoItem}>👨‍🍳 Chef matching & onboarding</Text>
          </View>

          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Consultation Fee</Text>
            <Text style={styles.feeAmount}>₹999</Text>
          </View>

          <GoButton
            title="Pay & Get My Plan"
            onPress={() => setSuccessModal(true)}
            style={{ marginTop: 8 }}
          />
        </View>
      </ScrollView>

      <Modal visible={successModal} transparent animationType="fade" onRequestClose={() => setSuccessModal(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.successEmoji}>🎉</Text>
            <Text style={styles.successTitle}>Payment Successful!</Text>
            <Text style={styles.successText}>Our nutritionist will contact you within 24 hours to discuss your goals and create your personalized plan.</Text>
            <View style={styles.successDetails}>
              <Text style={styles.successDetail}>📱 Watch for a call from +91 98765 00000</Text>
              <Text style={styles.successDetail}>📧 Check your email for the intake form</Text>
            </View>
            <GoButton title="Back to Home" onPress={() => { setSuccessModal(false); router.replace('/'); }} style={{ marginTop: 16 }} />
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
  card: {
    backgroundColor: '#242424', borderRadius: 16,
    padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#2E2E2E',
  },
  optionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 10 },
  optionBadge: {
    backgroundColor: '#32CD3222', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  optionBadgeB: { backgroundColor: '#FF8C0022' },
  optionBadgeText: { color: '#32CD32', fontSize: 11, fontWeight: 'bold' },
  cardTitle: { color: '#F5F5F5', fontSize: 17, fontWeight: 'bold' },
  cardDesc: { color: '#A0A0A0', fontSize: 13, lineHeight: 19, marginBottom: 16 },
  uploadBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#1A1A1A', borderRadius: 12,
    borderWidth: 1, borderColor: '#2E2E2E',
    borderStyle: 'dashed', padding: 16, marginBottom: 16,
  },
  uploadedBtn: { borderColor: '#32CD32', backgroundColor: '#32CD3211', borderStyle: 'solid' },
  uploadIcon: { fontSize: 20, marginRight: 10 },
  uploadText: { color: '#A0A0A0', fontSize: 13 },
  uploadedText: { color: '#32CD32' },
  fieldLabel: { color: '#A0A0A0', fontSize: 12, marginBottom: 8 },
  dropdown: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#1A1A1A', borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: '#2E2E2E',
  },
  dropdownPlaceholder: { color: '#A0A0A0', fontSize: 14 },
  dropdownSelected: { color: '#F5F5F5', fontSize: 14, fontWeight: '600' },
  dropdownArrow: { color: '#A0A0A0', fontSize: 12 },
  dropdownList: {
    backgroundColor: '#1A1A1A', borderRadius: 12,
    borderWidth: 1, borderColor: '#2E2E2E', marginTop: 4, overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row', alignItems: 'center',
    padding: 12, borderBottomWidth: 1, borderBottomColor: '#2E2E2E',
  },
  dropdownItemText: { color: '#F5F5F5', fontSize: 14, marginLeft: 10, flex: 1 },
  dropdownItemSpec: { color: '#A0A0A0', fontSize: 11 },
  infoBox: {
    backgroundColor: '#1A1A1A', borderRadius: 12,
    padding: 14, marginBottom: 16,
  },
  infoTitle: { color: '#F5F5F5', fontSize: 13, fontWeight: 'bold', marginBottom: 10 },
  infoItem: { color: '#A0A0A0', fontSize: 13, marginBottom: 6 },
  feeRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#32CD3211', borderRadius: 10,
    paddingHorizontal: 16, paddingVertical: 12, marginBottom: 8,
  },
  feeLabel: { color: '#F5F5F5', fontSize: 14 },
  feeAmount: { color: '#32CD32', fontSize: 20, fontWeight: 'bold' },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  modalCard: {
    backgroundColor: '#242424', borderRadius: 20,
    padding: 28, width: '100%', alignItems: 'center',
    borderWidth: 1, borderColor: '#2E2E2E',
  },
  successEmoji: { fontSize: 52, marginBottom: 12 },
  successTitle: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  successText: { color: '#A0A0A0', fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 16 },
  successDetails: {
    backgroundColor: '#1A1A1A', borderRadius: 12,
    padding: 14, width: '100%', marginBottom: 4,
  },
  successDetail: { color: '#F5F5F5', fontSize: 13, marginBottom: 6 },
});
