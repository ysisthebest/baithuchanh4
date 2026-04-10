import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { nectarTheme } from '../data/nectarData';

export default function AccountScreen({ session, onLogout }) {
  const menuItems = [
    { title: 'Orders', icon: 'receipt-outline' },
    { title: 'My Details', icon: 'person-outline' },
    { title: 'Delivery Address', icon: 'location-outline' },
    { title: 'Payment Methods', icon: 'card-outline' },
    { title: 'Promo Code', icon: 'pricetag-outline' },
    { title: 'Notifications', icon: 'notifications-outline' },
    { title: 'Help', icon: 'help-circle-outline' },
    { title: 'About', icon: 'information-circle-outline' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }} // 👈 tránh bị tab che
      >
        
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require('../../figma_home_assets/avt-acc.jpg')}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>
                {session?.name || 'Tinh Nguyen'}
              </Text>
              <Ionicons name="pencil" size={16} color={nectarTheme.green} />
            </View>

            <Text style={styles.email}>
              {session?.email || 'email@gmail.com'}
            </Text>
          </View>
        </View>

        {/* MENU */}
        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.row}>
              
              <View style={styles.left}>
                <Ionicons name={item.icon} size={20} color="#333" />
                <Text style={styles.label}>{item.title}</Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout} onPress={onLogout}>
          <Ionicons name="log-out-outline" size={20} color={nectarTheme.green} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginTop: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 20,
    marginRight: 15,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
  },

  email: {
    color: '#777',
    marginTop: 4,
  },

  menu: {
    marginTop: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  label: {
    fontSize: 15,
  },

  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#F2F3F2',
    gap: 8,
  },

  logoutText: {
    color: nectarTheme.green,
    fontWeight: '600',
    fontSize: 16,
  },
});