import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { nectarTheme } from '../data/nectarData';

export default function OrderFailScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require('../../figma_cart_assets/order_fail.png')}
        style={styles.image}
      />

      <Text style={styles.title}>Oops! Order Failed</Text>

      <Text style={styles.subtitle}>
        Something went terribly wrong.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
  navigation.reset({
    index: 0,
    routes: [
      {
        name: 'Main',
        state: {
          routes: [{ name: 'CartTab' }],
        },
      },
    ],
  })
}
      >
        <Text style={styles.buttonText}>Please Try Again</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() =>
  navigation.reset({
    index: 0,
    routes: [
      {
        name: 'Main',
        state: {
          routes: [{ name: 'ShopTab' }],
        },
      },
    ],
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