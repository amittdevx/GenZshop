import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

type AppSettingsContextValue = {
  showProductDescriptions: boolean;
  showProductCategories: boolean;
  compactProductCards: boolean;
  showAddToCartMessages: boolean;
  orderNotificationsEnabled: boolean;
  toggleShowProductDescriptions: (value: boolean) => void;
  toggleShowProductCategories: (value: boolean) => void;
  toggleCompactProductCards: (value: boolean) => void;
  toggleShowAddToCartMessages: (value: boolean) => void;
  toggleOrderNotificationsEnabled: (value: boolean) => void;
};

const AppSettingsContext = createContext<AppSettingsContextValue | undefined>(undefined);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [showProductDescriptions, setShowProductDescriptions] = useState(true);
  const [showProductCategories, setShowProductCategories] = useState(true);
  const [compactProductCards, setCompactProductCards] = useState(false);
  const [showAddToCartMessages, setShowAddToCartMessages] = useState(true);
  const [orderNotificationsEnabled, setOrderNotificationsEnabled] = useState(true);

  const value = useMemo(
    () => ({
      showProductDescriptions,
      showProductCategories,
      compactProductCards,
      showAddToCartMessages,
      orderNotificationsEnabled,
      toggleShowProductDescriptions: setShowProductDescriptions,
      toggleShowProductCategories: setShowProductCategories,
      toggleCompactProductCards: setCompactProductCards,
      toggleShowAddToCartMessages: setShowAddToCartMessages,
      toggleOrderNotificationsEnabled: setOrderNotificationsEnabled,
    }),
    [
      compactProductCards,
      orderNotificationsEnabled,
      showAddToCartMessages,
      showProductCategories,
      showProductDescriptions,
    ]
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext);

  if (!context) {
    throw new Error('useAppSettings must be used inside an AppSettingsProvider');
  }

  return context;
}
