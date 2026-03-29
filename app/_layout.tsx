import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AppSettingsProvider } from '@/context/AppSettingsContext';
import { CartProvider } from '@/context/CartContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppSettingsProvider>
        <CartProvider>
          <Stack>
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="otp"
              options={{
                title: 'Verify OTP',
                headerStyle: {
                  backgroundColor: '#2563eb',
                },
                headerTintColor: '#ffffff',
              }}
            />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="product/[id]"
              options={{
                title: 'Product Details',
                headerStyle: {
                  backgroundColor: '#2563eb',
                },
                headerTintColor: '#ffffff',
              }}
            />
          </Stack>
        </CartProvider>
      </AppSettingsProvider>
    </GestureHandlerRootView>
  );
}
