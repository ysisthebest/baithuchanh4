import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { nectarTheme } from '../data/nectarData';
import { Image } from 'react-native';
export default function CheckoutModal({ visible, onClose, total, onPlaceOrder }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Checkout</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} />
            </TouchableOpacity>
          </View>

          {/* CONTENT */}
          <ScrollView showsVerticalScrollIndicator={false}>

            {/* DELIVERY */}
            <TouchableOpacity style={styles.row}>
              <Text style={styles.label}>Delivery</Text>
              <View style={styles.right}>
                <Text style={styles.value}>Select Method</Text>
                <Ionicons name="chevron-forward" size={18} color="#999" />
              </View>
            </TouchableOpacity>

            {/* PAYMENT */}
            <TouchableOpacity style={styles.row}>
              <Text style={styles.label}>Payment</Text>
              <View style={styles.right}>
                <View style={styles.right}>
  <Image
    source={require('../../figma_cart_assets/discount.png')} // 👈 ảnh của mày
    style={styles.iconImage}
  />

  <Ionicons name="chevron-forward" size={18} color="#999" />
</View>
              </View>
            </TouchableOpacity>

            {/* PROMO */}
            <TouchableOpacity style={styles.row}>
              <Text style={styles.label}>Promo Code</Text>
              <View style={styles.right}>
                <Text style={styles.value}>Pick discount</Text>
                <Ionicons name="chevron-forward" size={18} color="#999" />
              </View>
            </TouchableOpacity>

            {/* TOTAL */}
            <TouchableOpacity style={styles.row}>
              <Text style={styles.label}>Total Cost</Text>
              <View style={styles.right}>
                <Text style={styles.value}>${total.toFixed(2)}</Text>
                <Ionicons name="chevron-forward" size={18} color="#999" />
              </View>
            </TouchableOpacity>

            <Text style={styles.terms}>
              By placing an order you agree to our{' '}
              <Text style={{ fontWeight: '600' }}>Terms And Conditions</Text>
            </Text>

          </ScrollView>

          {/* BUTTON */}
          <View style={styles.buttonWrap}>
            <TouchableOpacity style={styles.button} onPress={onPlaceOrder}>
              <Text style={styles.buttonText}>Place Order</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  label: {
    fontSize: 14,
    color: '#777',
  },

  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  value: {
    fontSize: 14,
    fontWeight: '500',
    marginRight: 6,
  },

  terms: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    paddingHorizontal: 20,
    lineHeight: 16,
  },

  buttonWrap: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  button: {
    height: 55,
    borderRadius: 16,
    backgroundColor: nectarTheme.green,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});