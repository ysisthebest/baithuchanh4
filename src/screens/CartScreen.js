import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

import { getImageSource, nectarTheme } from '../data/nectarData';
import { clearCart, getCart, updateCartItemQuantity } from '../utils/cartStorage';
import CheckoutModal from '../components/CheckoutModal';

// ================= COMPONENT CON =================

function QuantityControl({ quantity, onDecrease, onIncrease }) {
  return (
    <View style={styles.quantityControl}>
      <TouchableOpacity onPress={onDecrease}>
        <Ionicons name="remove" size={20} color="#B3B3B3" />
      </TouchableOpacity>

      <View style={styles.quantityValueWrap}>
        <Text style={styles.quantityValue}>{quantity}</Text>
      </View>

      <TouchableOpacity onPress={onIncrease}>
        <Ionicons name="add" size={20} color={nectarTheme.green} />
      </TouchableOpacity>
    </View>
  );
}

function CartItem({ item, onDecrease, onIncrease, onRemove }) {
  return (
    <View style={styles.itemRow}>
      <Image source={getImageSource(item.imageKey)} style={styles.itemImage} />

      <View style={styles.itemContent}>
        <View style={styles.itemHead}>
          <View style={styles.itemMeta}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
          </View>

          <TouchableOpacity onPress={onRemove}>
            <Ionicons name="close" size={18} color="#B3B3B3" />
          </TouchableOpacity>
        </View>

        <View style={styles.itemFoot}>
          <QuantityControl
            quantity={item.quantity}
            onDecrease={onDecrease}
            onIncrease={onIncrease}
          />
          <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );
}

function EmptyCart({ navigation }) {
  return (
    <View style={styles.emptyState}>
      <Ionicons name="cart-outline" size={40} color={nectarTheme.green} />
      <Text style={styles.emptyTitle}>Your cart is empty</Text>
      <TouchableOpacity onPress={() => navigation.navigate('ExploreTab')}>
        <Text style={styles.emptyButtonText}>Start shopping</Text>
      </TouchableOpacity>
    </View>
  );
}

function CheckoutButton({ total, onPress }) {
  return (
    <TouchableOpacity style={styles.checkoutButton} onPress={onPress}>
      <Text style={styles.checkoutText}>Go to Checkout</Text>

      <View style={styles.checkoutBadge}>
        <Text style={styles.checkoutBadgeText}>${total.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

// ================= MAIN =================

export default function CartScreen({ navigation }) {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const tabBarHeight = useBottomTabBarHeight();

  const loadCart = useCallback(async () => {
    const items = await getCart();
    setCartItems(items);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, [loadCart])
  );

  const handleQuantityChange = async (id, nextQuantity) => {
    const updated = await updateCartItemQuantity(id, nextQuantity);
    setCartItems(updated);
  };

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  // ================= CHECKOUT LOGIC =================
  const handleCheckout = async () => {
    console.log('TOTAL =', total);
    // ❌ Tổng tiền quá 100$
    if (total > 100) {
      navigation.navigate('OrderFail', {
        reason: 'Order exceeds limit ($100)',
      });
      return;
    }

    // ✅ SUCCESS
    await clearCart();
    setCartItems([]);
    setShowCheckout(false);

    navigation.replace('OrderSuccess');
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />

      <View style={styles.container}>
        <Text style={styles.title}>My Cart</Text>

        {cartItems.length === 0 ? (
          <EmptyCart navigation={navigation} />
        ) : (
          <>
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item.id}
              contentContainerStyle={[
                styles.listContent,
                { paddingBottom: tabBarHeight + 100 },
              ]}
              renderItem={({ item }) => (
                <CartItem
                  item={item}
                  onDecrease={() =>
                    handleQuantityChange(item.id, item.quantity - 1)
                  }
                  onIncrease={() =>
                    handleQuantityChange(item.id, item.quantity + 1)
                  }
                  onRemove={() => handleQuantityChange(item.id, 0)}
                />
              )}
            />

            {/* 👇 Ẩn khi mở modal */}
            {!showCheckout && (
              <View style={[styles.checkoutWrap, { bottom: tabBarHeight + 10 }]}>
                <CheckoutButton
                  total={total}
                  onPress={() => setShowCheckout(true)}
                />
              </View>
            )}
          </>
        )}
      </View>

      {/* MODAL */}
      <CheckoutModal
        visible={showCheckout}
        onClose={() => setShowCheckout(false)}
        total={total}
        onPlaceOrder={handleCheckout}
      />
    </SafeAreaView>
  );
}

// ================= STYLE =================

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: nectarTheme.background },
  container: { flex: 1 },

  title: {
    marginTop: 40,
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDED',
  },

  listContent: {
    paddingHorizontal: 20,
  },

  itemRow: {
    flexDirection: 'row',
    paddingVertical: 16,
  },

  itemImage: {
    width: 70,
    height: 70,
    marginRight: 15,
  },

  itemContent: { flex: 1 },

  itemHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  itemName: { fontWeight: '600', fontSize: 16 },
  itemSubtitle: { color: '#888', fontSize: 13 },

  itemFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  itemPrice: { fontWeight: '600', fontSize: 16 },

  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  quantityValueWrap: {
    marginHorizontal: 10,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },

  quantityValue: {
    fontWeight: '600',
  },

  checkoutWrap: {
    position: 'absolute',
    left: 20,
    right: 20,
  },

  checkoutButton: {
    height: 55,
    backgroundColor: nectarTheme.green,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkoutText: { color: '#fff', fontWeight: '600' },

  checkoutBadge: {
    position: 'absolute',
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  checkoutBadgeText: { color: '#fff' },

  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyTitle: { fontSize: 18, marginTop: 10 },

  emptyButtonText: {
    color: nectarTheme.green,
    marginTop: 10,
  },
});