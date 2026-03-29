import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppSettings } from '@/context/AppSettingsContext';

export default function SettingsScreen() {
  const {
    compactProductCards,
    orderNotificationsEnabled,
    showAddToCartMessages,
    showProductCategories,
    showProductDescriptions,
    toggleCompactProductCards,
    toggleOrderNotificationsEnabled,
    toggleShowAddToCartMessages,
    toggleShowProductCategories,
    toggleShowProductDescriptions,
  } = useAppSettings();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shopping Experience</Text>

          <View style={styles.settingRow}>
            <View style={styles.textBlock}>
              <Text style={styles.label}>Show product descriptions</Text>
              <Text style={styles.helper}>
                Display short product descriptions on the Home screen.
              </Text>
            </View>
            <Switch
              value={showProductDescriptions}
              onValueChange={toggleShowProductDescriptions}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={showProductDescriptions ? '#2563eb' : '#f9fafb'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.textBlock}>
              <Text style={styles.label}>Show product categories</Text>
              <Text style={styles.helper}>
                Display the product category on the Home and Details screens.
              </Text>
            </View>
            <Switch
              value={showProductCategories}
              onValueChange={toggleShowProductCategories}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={showProductCategories ? '#2563eb' : '#f9fafb'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.textBlock}>
              <Text style={styles.label}>Compact product cards</Text>
              <Text style={styles.helper}>
                Reduce product image size to fit more items on the screen.
              </Text>
            </View>
            <Switch
              value={compactProductCards}
              onValueChange={toggleCompactProductCards}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={compactProductCards ? '#2563eb' : '#f9fafb'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.textBlock}>
              <Text style={styles.label}>Add to cart confirmations</Text>
              <Text style={styles.helper}>
                Show alerts and messages when products are added to the cart.
              </Text>
            </View>
            <Switch
              value={showAddToCartMessages}
              onValueChange={toggleShowAddToCartMessages}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={showAddToCartMessages ? '#2563eb' : '#f9fafb'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.textBlock}>
              <Text style={styles.label}>Order notifications</Text>
              <Text style={styles.helper}>
                Keep app notifications ready for future order updates.
              </Text>
            </View>
            <Switch
              value={orderNotificationsEnabled}
              onValueChange={toggleOrderNotificationsEnabled}
              trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
              thumbColor={orderNotificationsEnabled ? '#2563eb' : '#f9fafb'}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  textBlock: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  helper: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
  },
});
