import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [otp, setOtp] = useState('');

  const maskedPhone = useMemo(() => {
    if (!phone) {
      return '';
    }

    const lastFourDigits = phone.slice(-4);
    return `******${lastFourDigits}`;
  }, [phone]);

  const handleVerifyOtp = () => {
    if (otp.trim().length < 4) {
      Alert.alert('Invalid OTP', 'Please enter the 4-digit mock OTP.');
      return;
    }

    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
        style={styles.content}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <Text style={styles.title}>Verify OTP</Text>
            <Text style={styles.subtitle}>
              Enter the mock OTP sent to {maskedPhone || 'your mobile number'}.
            </Text>
            <Text style={styles.mockHint}>Use any 4 digits, for example `1234`.</Text>
            <TextInput
              keyboardType="number-pad"
              maxLength={6}
              onChangeText={setOtp}
              placeholder="Enter OTP"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={otp}
            />
            <Pressable
              disabled={otp.trim().length < 4}
              onPress={handleVerifyOtp}
              style={[
                styles.button,
                otp.trim().length < 4 && styles.buttonDisabled,
              ]}>
              <Text style={styles.buttonText}>Verify and Continue</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eff6ff',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 80,
    paddingBottom: 140,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  mockHint: {
    fontSize: 13,
    color: '#2563eb',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    marginBottom: 16,
    backgroundColor: '#f8fafc',
    letterSpacing: 6,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
