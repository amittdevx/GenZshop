import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppSettings } from '@/context/AppSettingsContext';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/shop';

const REQUEST_TIMEOUT_MS = 8000;

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, totalItems } = useCart();
  const { compactProductCards, showAddToCartMessages, showProductCategories } =
    useAppSettings();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const snackbarTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const startTranslateX = useSharedValue(0);
  const startTranslateY = useSharedValue(0);

  useEffect(() => {
    fetchProduct();

    return () => {
      if (snackbarTimerRef.current) {
        clearTimeout(snackbarTimerRef.current);
      }
    };
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    setErrorMessage('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error('Unable to load this product right now.');
      }

      const json = await response.json();
      setProduct(json);
    } catch (error) {
      setProduct(null);
      setErrorMessage(
        error instanceof Error && error.name === 'AbortError'
          ? 'The internet is too slow. Please try again.'
          : 'Unable to load this product. Please check your internet and try again.'
      );
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) {
      return;
    }

    addToCart(product);

    if (!showAddToCartMessages) {
      return;
    }

    setShowSnackbar(true);

    if (snackbarTimerRef.current) {
      clearTimeout(snackbarTimerRef.current);
    }

    snackbarTimerRef.current = setTimeout(() => {
      setShowSnackbar(false);
    }, 2000);
  };

  const handleOpenImageViewer = () => {
    scale.value = 1;
    savedScale.value = 1;
    translateX.value = 0;
    translateY.value = 0;
    startTranslateX.value = 0;
    startTranslateY.value = 0;
    setShowImageViewer(true);
  };

  const handleCloseImageViewer = () => {
    setShowImageViewer(false);
    scale.value = 1;
    savedScale.value = 1;
    translateX.value = 0;
    translateY.value = 0;
    startTranslateX.value = 0;
    startTranslateY.value = 0;
  };

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      const nextScale = savedScale.value * event.scale;
      scale.value = Math.min(Math.max(nextScale, 1), 4);
    })
    .onEnd(() => {
      savedScale.value = scale.value;

      if (scale.value <= 1) {
        scale.value = withTiming(1);
        savedScale.value = 1;
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        startTranslateX.value = 0;
        startTranslateY.value = 0;
      }
    });

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startTranslateX.value = translateX.value;
      startTranslateY.value = translateY.value;
    })
    .onUpdate((event) => {
      if (scale.value <= 1) {
        return;
      }

      translateX.value = startTranslateX.value + event.translationX;
      translateY.value = startTranslateY.value + event.translationY;
    })
    .onEnd(() => {
      if (scale.value <= 1) {
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
      }
    });

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > 1) {
        scale.value = withTiming(1);
        savedScale.value = 1;
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        startTranslateX.value = 0;
        startTranslateY.value = 0;
      } else {
        scale.value = withTiming(2);
        savedScale.value = 2;
      }
    });

  const composedGesture = Gesture.Simultaneous(
    Gesture.Simultaneous(pinchGesture, panGesture),
    doubleTapGesture
  );

  const animatedImageStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loaderText}>Loading product...</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.stateContainer}>
          <Text style={styles.stateTitle}>Product could not be loaded</Text>
          <Text style={styles.stateText}>{errorMessage}</Text>
          <Pressable onPress={fetchProduct} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.stateContainer}>
          <Text style={styles.stateTitle}>Product not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => router.push('/cart')} style={styles.headerCartButton}>
              <Ionicons name="cart-outline" size={24} color="#ffffff" />
              {totalItems > 0 ? (
                <View style={styles.headerCartBadge}>
                  <Text style={styles.headerCartBadgeText}>{totalItems}</Text>
                </View>
              ) : null}
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Pressable onPress={handleOpenImageViewer}>
            <Image
              source={{ uri: product.image }}
              style={[styles.image, compactProductCards && styles.compactImage]}
            />
          </Pressable>
          <Text style={styles.title}>{product.title}</Text>
          {showProductCategories ? (
            <Text style={styles.category}>{product.category}</Text>
          ) : null}
          <Text style={styles.price}>Rs. {product.price.toFixed(2)}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Pressable onPress={handleAddToCart} style={styles.button}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </Pressable>
        </View>
      </ScrollView>
      <Modal
        animationType="fade"
        transparent
        visible={showImageViewer}
        onRequestClose={handleCloseImageViewer}>
        <GestureHandlerRootView style={styles.modalOverlay}>
          <SafeAreaView style={styles.modalSafeArea}>
            <View style={styles.modalHeader}>
              <Pressable onPress={handleCloseImageViewer} style={styles.closeButton}>
                <Ionicons name="close" size={26} color="#ffffff" />
              </Pressable>
            </View>
            <View style={styles.modalImageContainer}>
              <GestureDetector gesture={composedGesture}>
                <Animated.View style={animatedImageStyle}>
                  <Image source={{ uri: product.image }} style={styles.modalImage} />
                </Animated.View>
              </GestureDetector>
            </View>
            <Text style={styles.gestureHint}>Pinch to zoom and drag with one finger</Text>
          </SafeAreaView>
        </GestureHandlerRootView>
      </Modal>
      {showSnackbar ? (
        <View style={styles.snackbar}>
          <Text style={styles.snackbarText}>Added to cart</Text>
        </View>
      ) : null}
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
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 12,
    color: '#6b7280',
    fontSize: 15,
  },
  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  stateTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  stateText: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 18,
  },
  retryButton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  retryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  image: {
    width: '100%',
    height: 280,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  compactImage: {
    height: 220,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  category: {
    fontSize: 14,
    color: '#6b7280',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2563eb',
    marginBottom: 14,
  },
  description: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 18,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  snackbar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: '#111827',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  snackbarText: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: '700',
  },
  headerCartButton: {
    padding: 5,
    marginRight: 4,
  },
  headerCartBadge: {
    position: 'absolute',
    right: 1,
    top: 1,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#e00606',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 1,
  },
  headerCartBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.94)',
  },
  modalSafeArea: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  closeButton: {
    top: 30,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalImageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalImage: {
    width: 320,
    height: 320,
    resizeMode: 'contain',
  },
  gestureHint: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
    paddingBottom: 28,
    opacity: 0.85,
  },
});
