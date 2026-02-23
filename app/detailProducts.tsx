import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Dimensions, StatusBar, Platform } from 'react-native'
import React from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const { width } = Dimensions.get('window');

type productType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export default function DetailProducts() {
  const parameter = useLocalSearchParams();
  const router = useRouter();
  
  const produk: productType | null = parameter.product 
    ? JSON.parse(parameter.product as string) 
    : null;

  if (!produk) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#999' }}>Memuat Data Produk...</Text>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <View style={styles.headerNav}>
        <TouchableOpacity style={styles.circleButton} onPress={() => router.back()}>
          <Text style={styles.iconText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.circleButton}>
            <Text style={{ fontSize: 18 }}>📤</Text> 
          </TouchableOpacity>
          <TouchableOpacity style={styles.circleButton}>
            <Text style={{ fontSize: 20 }}>🛒</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: produk.image }} style={styles.productImage} resizeMode="contain" />
        </View>

        <View style={styles.contentCard}>
          <Text style={styles.priceText}>${produk.price}</Text>
          <Text style={styles.titleText}>{produk.title}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.ratingBox}>
              <Text style={{ fontSize: 14 }}>⭐</Text>
              <Text style={styles.ratingVal}>{produk.rating?.rate ?? '0'}</Text>
              <Text style={styles.ratingCount}>({produk.rating?.count ?? '0'})</Text>
            </View>
            <View style={styles.verticalDivider} />
            <Text style={styles.soldText}>Terjual 1rb+</Text>
          </View>
        </View>

        <View style={styles.sectionDivider} />

        <View style={styles.contentCard}>
          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <View style={styles.tagLabel}>
            <Text style={styles.tagText}>{produk.category}</Text>
          </View>
          <Text style={styles.descText}>{produk.description}</Text>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.bottomAction}>
        <TouchableOpacity style={styles.iconActionBtn}>
          <Text style={{ fontSize: 22 }}>💬</Text>
        </TouchableOpacity>
        
        <View style={styles.mainActionGroup}>
          <TouchableOpacity style={styles.btnOutline}>
            <Text style={styles.btnOutlineText}>Beli Langsung</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>+ Keranjang</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  headerNav: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    zIndex: 99,
  },
  headerRight: { flexDirection: 'row', gap: 12 },
  circleButton: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  iconText: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  imageWrapper: {
    width: width,
    height: width * 1.1,
    backgroundColor: '#fff',
    padding: 30,
    justifyContent: 'center'
  },
  productImage: { width: '100%', height: '100%' },
  contentCard: { paddingHorizontal: 20, paddingVertical: 15 },
  priceText: { fontSize: 26, fontWeight: '800', color: '#2d3436' },
  titleText: { fontSize: 18, color: '#2d3436', marginTop: 5, lineHeight: 24, fontWeight: '500' },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingVal: { fontWeight: 'bold', fontSize: 15, color: '#2d3436' },
  ratingCount: { color: '#b2bec3', fontSize: 13 },
  verticalDivider: { width: 1.5, height: 14, backgroundColor: '#eee', marginHorizontal: 15 },
  soldText: { color: '#636e72', fontSize: 14 },
  sectionDivider: { height: 8, backgroundColor: '#F7F9FA' },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#2d3436', marginBottom: 10 },
  tagLabel: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 12,
  },
  tagText: { color: '#03AC0E', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
  descText: { fontSize: 15, color: '#4a4a4a', lineHeight: 23, textAlign: 'justify' },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    elevation: 10,
  },
  iconActionBtn: {
    width: 48,
    height: 48,
    borderWidth: 1.5,
    borderColor: '#eee',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mainActionGroup: { flex: 1, flexDirection: 'row', gap: 10 },
  btnOutline: {
    flex: 1,
    height: 48,
    borderWidth: 1.5,
    borderColor: '#03AC0E',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnOutlineText: { color: '#03AC0E', fontWeight: 'bold', fontSize: 14 },
  btnPrimary: {
    flex: 1,
    height: 48,
    backgroundColor: '#03AC0E',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnPrimaryText: { color: '#fff', fontWeight: 'bold', fontSize: 14 }
});