import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet,
  SafeAreaView, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import AvatarCircle from '../components/AvatarCircle';
import GoButton from '../components/GoButton';

const STEPS = ['Interest', 'Phone Vetting', 'Kitchen Audit', 'Confirmation'];

export default function ChefApplicationScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', city: '', specialty: '' });
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const DATES = ['Mar 30', 'Mar 31', 'Apr 1', 'Apr 2'];
  const TIMES = ['10 AM', '12 PM', '2 PM', '4 PM'];

  const canProceed = () => {
    if (step === 0) return form.name && form.phone && form.city && form.specialty;
    if (step === 2) return selectedDate && selectedTime;
    return true;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Join Our Kitchen</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <AvatarCircle initials="R" color="#32CD32" size={36} fontSize={14} />
        </TouchableOpacity>
      </View>

      {/* Stepper */}
      <View style={styles.stepper}>
        {STEPS.map((s, i) => (
          <View key={i} style={styles.stepItem}>
            <View style={[styles.stepCircle, i <= step && styles.stepCircleActive, i < step && styles.stepCircleDone]}>
              {i < step ? (
                <Text style={styles.stepCheckmark}>✓</Text>
              ) : (
                <Text style={[styles.stepNum, i <= step && styles.stepNumActive]}>{i + 1}</Text>
              )}
            </View>
            {i < STEPS.length - 1 && (
              <View style={[styles.stepLine, i < step && styles.stepLineDone]} />
            )}
          </View>
        ))}
      </View>
      <Text style={styles.stepTitle}>{STEPS[step]}</Text>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Step 0: Interest Form */}
        {step === 0 && (
          <View>
            <Text style={styles.stepDesc}>Tell us a bit about yourself to get started!</Text>
            {[
              { key: 'name', label: 'Full Name', placeholder: 'e.g. Sunita Sharma' },
              { key: 'phone', label: 'Phone Number', placeholder: '+91 98765 43210', keyboardType: 'phone-pad' },
              { key: 'city', label: 'City', placeholder: 'e.g. Bengaluru' },
              { key: 'specialty', label: 'Cooking Specialty', placeholder: 'e.g. North Indian, South Indian...' },
            ].map(field => (
              <View key={field.key} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{field.label}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  placeholderTextColor="#A0A0A0"
                  value={form[field.key]}
                  onChangeText={v => setForm(prev => ({ ...prev, [field.key]: v }))}
                  keyboardType={field.keyboardType || 'default'}
                />
              </View>
            ))}
          </View>
        )}

        {/* Step 1: Phone Vetting */}
        {step === 1 && (
          <View style={styles.infoCard}>
            <Text style={styles.infoEmoji}>📞</Text>
            <Text style={styles.infoTitle}>Our team will call you for a quick chat!</Text>
            <Text style={styles.infoDesc}>
              A GoHomeyy team member will call {form.phone || 'your number'} within 24 hours to learn more about your cooking experience, cuisine expertise, and what makes your food special.
            </Text>
            <View style={styles.infoPoints}>
              <Text style={styles.infoPoint}>✓ 10-minute friendly conversation</Text>
              <Text style={styles.infoPoint}>✓ No technical questions</Text>
              <Text style={styles.infoPoint}>✓ Just your passion for cooking!</Text>
            </View>
          </View>
        )}

        {/* Step 2: Kitchen Audit */}
        {step === 2 && (
          <View>
            <View style={styles.infoCard}>
              <Text style={styles.infoEmoji}>🏠</Text>
              <Text style={styles.infoTitle}>Schedule a Kitchen Audit</Text>
              <Text style={styles.infoDesc}>
                A quick 15-minute video call where our food safety team virtually audits your kitchen setup to ensure it meets our hygiene standards.
              </Text>
            </View>
            <Text style={styles.fieldLabel}>Select Date</Text>
            <View style={styles.optionRow}>
              {DATES.map(d => (
                <TouchableOpacity
                  key={d}
                  style={[styles.optionChip, selectedDate === d && styles.optionChipActive]}
                  onPress={() => setSelectedDate(d)}
                >
                  <Text style={[styles.optionText, selectedDate === d && styles.optionTextActive]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={[styles.fieldLabel, { marginTop: 16 }]}>Select Time</Text>
            <View style={styles.optionRow}>
              {TIMES.map(t => (
                <TouchableOpacity
                  key={t}
                  style={[styles.optionChip, selectedTime === t && styles.optionChipActive]}
                  onPress={() => setSelectedTime(t)}
                >
                  <Text style={[styles.optionText, selectedTime === t && styles.optionTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <View style={styles.successCard}>
            <Text style={styles.successEmoji}>🎉</Text>
            <Text style={styles.successTitle}>Application Submitted!</Text>
            <Text style={styles.successDesc}>
              Thank you, {form.name || 'Chef'}! We'll review your application and be in touch within 48 hours. Get ready to cook for thousands of happy customers!
            </Text>
            <View style={styles.successPoints}>
              <Text style={styles.successPoint}>📱 Check your phone for our call</Text>
              <Text style={styles.successPoint}>📧 Confirmation email sent</Text>
              <Text style={styles.successPoint}>⏰ Response within 48 hours</Text>
            </View>
            <GoButton title="Back to Home" onPress={() => router.replace('/')} style={{ marginTop: 20 }} />
          </View>
        )}
      </ScrollView>

      {step < 3 && (
        <View style={styles.footer}>
          <GoButton
            title={step === 2 ? 'Submit Application' : 'Next →'}
            disabled={!canProceed()}
            onPress={() => setStep(prev => prev + 1)}
          />
        </View>
      )}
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
  stepper: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 28, marginBottom: 4 },
  stepItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  stepCircle: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#2E2E2E', alignItems: 'center', justifyContent: 'center',
  },
  stepCircleActive: { backgroundColor: '#32CD32' },
  stepCircleDone: { backgroundColor: '#32CD32' },
  stepNum: { color: '#A0A0A0', fontSize: 13, fontWeight: 'bold' },
  stepNumActive: { color: '#1A1A1A' },
  stepCheckmark: { color: '#1A1A1A', fontSize: 14, fontWeight: 'bold' },
  stepLine: { flex: 1, height: 2, backgroundColor: '#2E2E2E', marginHorizontal: 4 },
  stepLineDone: { backgroundColor: '#32CD32' },
  stepTitle: { color: '#F5F5F5', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 8, marginTop: 8 },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 20 },
  stepDesc: { color: '#A0A0A0', fontSize: 14, marginBottom: 20, lineHeight: 20 },
  fieldGroup: { marginBottom: 16 },
  fieldLabel: { color: '#A0A0A0', fontSize: 12, fontWeight: '600', marginBottom: 8 },
  input: {
    backgroundColor: '#242424', borderRadius: 12,
    borderWidth: 1, borderColor: '#2E2E2E',
    paddingHorizontal: 14, paddingVertical: 14,
    color: '#F5F5F5', fontSize: 14,
  },
  infoCard: {
    backgroundColor: '#242424', borderRadius: 16,
    padding: 24, alignItems: 'center',
    borderWidth: 1, borderColor: '#2E2E2E', marginBottom: 16,
  },
  infoEmoji: { fontSize: 48, marginBottom: 16 },
  infoTitle: { color: '#F5F5F5', fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  infoDesc: { color: '#A0A0A0', fontSize: 14, textAlign: 'center', lineHeight: 21 },
  infoPoints: { marginTop: 16, width: '100%' },
  infoPoint: { color: '#32CD32', fontSize: 13, marginBottom: 8 },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  optionChip: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12,
    backgroundColor: '#242424', borderWidth: 1, borderColor: '#2E2E2E',
  },
  optionChipActive: { backgroundColor: '#32CD32', borderColor: '#32CD32' },
  optionText: { color: '#A0A0A0', fontSize: 13 },
  optionTextActive: { color: '#1A1A1A', fontWeight: 'bold' },
  successCard: { alignItems: 'center', paddingVertical: 20 },
  successEmoji: { fontSize: 64, marginBottom: 16 },
  successTitle: { color: '#F5F5F5', fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  successDesc: { color: '#A0A0A0', fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  successPoints: { width: '100%', backgroundColor: '#242424', borderRadius: 14, padding: 16 },
  successPoint: { color: '#F5F5F5', fontSize: 13, marginBottom: 8 },
  footer: { padding: 20, paddingBottom: 30 },
});
