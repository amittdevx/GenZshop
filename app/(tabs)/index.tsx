import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppSettings } from '@/context/AppSettingsContext';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/shop';

const PAGE_SIZE = 4;
const REQUEST_TIMEOUT_MS = 8000;

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [visibleProducts, setVisibleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const endReachedDuringMomentum = useRef(false);
  const {
    compactProductCards,
    showAddToCartMessages,
    showProductCategories,
    showProductDescriptions,
  } = useAppSettings();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (options?: { isRefreshing?: boolean }) => {
    if (options?.isRefreshing) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setErrorMessage('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('https://fakestoreapi.com/products', {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error('Unable to load products right now.');
      }

      const json = await response.json();
      setProducts(json);
      setVisibleProducts(json.slice(0, PAGE_SIZE));
      setPage(1);
    } catch (error) {
      setProducts([]);
      setVisibleProducts([]);
      setErrorMessage(
        error instanceof Error && error.name === 'AbortError'
          ? 'The internet is too slow. Please try again.'
          : 'Unable to load products. Please check your internet and try again.'
      );
    } finally {
      clearTimeout(timeoutId);
      if (options?.isRefreshing) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  };

  const hasMoreProducts = visibleProducts.length < products.length;

  const handleLoadMore = () => {
    if (loadingMore || !hasMoreProducts) {
      return;
    }

    setLoadingMore(true);
    const nextPage = page + 1;
    const nextProducts = products.slice(0, nextPage * PAGE_SIZE);

    setVisibleProducts(nextProducts);
    setPage(nextPage);
    setLoadingMore(false);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);

    if (showAddToCartMessages) {
      Alert.alert('Added to cart', `${product.title} added to cart.`);
    }
  };

  const handleRefresh = () => {
    fetchProducts({ isRefreshing: true });
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loaderText}>Loading products...</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.stateContainer}>
          <Text style={styles.stateTitle}>Products could not be loaded</Text>
          <Text style={styles.stateText}>{errorMessage}</Text>
          <Pressable onPress={() => fetchProducts()} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={visibleProducts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        onEndReached={() => {
          if (!endReachedDuringMomentum.current) {
            handleLoadMore();
            endReachedDuringMomentum.current = true;
          }
        }}
        onEndReachedThreshold={0.4}
        onMomentumScrollBegin={() => {
          endReachedDuringMomentum.current = false;
        }}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator color="#2563eb" />
            </View>
          ) : (
            <Text style={styles.endText}>
              {hasMoreProducts ? 'Scroll for more products' : 'No more products'}
            </Text>
          )
        }
        renderItem={({ item }) => (
          <View style={[styles.card, compactProductCards && styles.compactCard]}>
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/product/[id]',
                  params: { id: item.id.toString() },
                })
              }>
              <Image
                source={{ uri: item.image }}
                style={[styles.image, compactProductCards && styles.compactImage]}
              />
            </Pressable>
            <Text style={styles.title}>{item.title}</Text>
            {showProductCategories ? (
              <Text style={styles.category}>{item.category}</Text>
            ) : null}
            {showProductDescriptions ? (
              <Text numberOfLines={2} style={styles.description}>
                {item.description}
              </Text>
            ) : null}
            <View style={styles.row}>
              <Text style={styles.price}>Rs. {item.price.toFixed(2)}</Text>
              <Pressable onPress={() => handleAddToCart(item)} style={styles.button}>
                <Text style={styles.buttonText}>Add to Cart</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  listContent: {
    padding: 12,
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  compactCard: {
    padding: 12,
  },
  image: {
    width: '100%',
    height: 220,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  compactImage: {
    height: 150,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  category: {
    fontSize: 13,
    color: '#6b7280',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2563eb',
    flex: 1,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  endText: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 4,
    marginBottom: 20,
    fontSize: 14,
  },
});
