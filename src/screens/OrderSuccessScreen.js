import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { nectarTheme } from '../data/nectarData';

export default function OrderSuccessScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require('../../figma_cart_assets/order_success.png')} // 👈 ảnh mày
        style={styles.image}
      />

      <Text style={styles.title}>Your Order has been accepted</Text>

      <Text style={styles.subtitle}>
        Your items has been placed and is on it's way to being processed
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
  navigation.navigate('Main', {
    screen: 'ShopTab', // 👈 về trang shop
  })
}
      >
        <Text style={styles.buttonText}>Track Order</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() =>
  navigation.navigate('Main', {
    screen: 'ShopTab', // 👈 về trang shop
  })
}>
        <Text style={styles.back}>Back to home</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 30,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  button: {
    width: '100%',
    height: 55,
    backgroundColor: nectarTheme.green,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  back: {
    marginTop: 20,
    color: '#333',
  },
});