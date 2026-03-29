import { router } from 'expo-router';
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

export default function LoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const sanitizedPhoneNumber = useMemo(
    () => phoneNumber.replace(/[^0-9]/g, ''),
    [phoneNumber]
  );
  const isIndianMobileNumberValid = /^[6-9]\d{9}$/.test(sanitizedPhoneNumber);

  const handleSendOtp = () => {
    if (!isIndianMobileNumberValid) {
      Alert.alert(
        'Invalid mobile number',
        'Please enter a valid Indian mobile number starting with 6, 7, 8, or 9.'
      );
      return;
    }

    router.replace({
      pathname: '/otp',
      params: {
        phone: `+91 ${sanitizedPhoneNumber}`,
      },
    });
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
          <View style={styles.brandBlock}>
            <Text style={styles.brandTitle}>GenZshop</Text>
            <Text style={styles.brandSubtitle}>
              Discover trending products with a fast and simple shopping flow.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Login</Text>
            <Text style={styles.cardText}>
              Enter a valid Indian mobile number to receive a mock OTP.
            </Text>
            <Text style={styles.countryCode}>+91 India</Text>
            <TextInput
              keyboardType="phone-pad"
              maxLength={10}
              onChangeText={(value) => setPhoneNumber(value.replace(/[^0-9]/g, ''))}
              placeholder="Enter 10-digit mobile number"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              value={phoneNumber}
            />
            <Text style={styles.helperText}>
              Mobile number must be 10 digits and start with 6, 7, 8, or 9.
            </Text>
            <Pressable
              disabled={!isIndianMobileNumberValid}
              onPress={handleSendOtp}
              style={[
                styles.button,
                !isIndianMobileNumberValid && styles.buttonDisabled,
              ]}>
              <Text style={styles.buttonText}>Send OTP</Text>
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
    paddingTop: 60,
    paddingBottom: 140,
  },
  brandBlock: {
    marginBottom: 24,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1d4ed8',
    marginBottom: 8,
  },
  brandSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  countryCode: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563eb',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    marginBottom: 10,
    backgroundColor: '#f8fafc',
  },
  helperText: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 16,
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
