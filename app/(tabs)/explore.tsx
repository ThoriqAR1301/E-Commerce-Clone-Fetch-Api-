import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Dimensions, Pressable, TextInput, StatusBar, FlatList, NativeSyntheticEvent, NativeScrollEvent } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const windowWidth = Dimensions.get('window').width;
const cardWidth = (windowWidth - 40) / 2;

const BANNER_IMAGE = require('../../assets/images/571d76b1-f58f-4fa9-8a38-26c1e5d8f3d5.png');

type productType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number };
}

export default function ExploreScreen() {
  const [data, setData] = useState<productType[]>([]);
  const [likedItems, setLikedItems] = useState<number[]>([]);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('For You');
  const [selectedAddress, setSelectedAddress] = useState('Rumah Denis Alwan (Utama)');
  const [showAddressMenu, setShowAddressMenu] = useState(false);

  const bannerRef = useRef<FlatList>(null);
  const topRatedRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then(result => setData(result))
      .catch(err => console.log("Network Error: ", err));
  }, []);

  useEffect(() => {
    const topRatedLength = [...data].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 6).length;
    
    if (topRatedLength > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          const offset = nextIndex * 132;

          if (nextIndex >= topRatedLength * 2) {
            topRatedRef.current?.scrollToOffset({ offset: topRatedLength * 132, animated: false });
            return topRatedLength;
          }

          topRatedRef.current?.scrollToOffset({ offset, animated: true });
          return nextIndex;
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [data]);

  const toggleLike = (id: number) => {
    setLikedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const filteredData = data.filter(item => {
    const matchesTab = 
      activeTab === 'Technology' ? item.category === 'electronics' :
      activeTab === 'Shirts' ? item.category !== 'electronics' : true;
    
    const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const infiniteBanners = [BANNER_IMAGE, BANNER_IMAGE, BANNER_IMAGE, BANNER_IMAGE, BANNER_IMAGE];
  const topRatedBase = [...data].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 6);
  const infiniteTopRated = [...topRatedBase, ...topRatedBase, ...topRatedBase];

  const handleInfiniteScroll = (e: NativeSyntheticEvent<NativeScrollEvent>, ref: React.RefObject<FlatList | null>, originalLength: number) => {
    const contentOffset = e.nativeEvent.contentOffset.x;
    const viewSize = e.nativeEvent.layoutMeasurement.width;
    
    if (contentOffset <= 0 && ref.current) {
      ref.current.scrollToOffset({ offset: originalLength * viewSize, animated: false });
    }
  };

  return (
    <LinearGradient colors={['#1B5E20', '#388E3C', '#C8E6C9']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
        
        <View style={styles.topHeader}>
          <View style={styles.searchContainer}>
            <Text style={{ fontSize: 16 }}>🔍</Text>
            <TextInput 
              style={styles.textInput}
              placeholder="Cari di Tokopedia"
              value={searchText}
              onChangeText={setSearchText}
              placeholderTextColor="#999"
            />
          </View>
          <View style={styles.headerIconWrapper}>
            {['✉️', '🔔', '🛒', '≡'].map((icon, idx) => (
              <TouchableOpacity key={idx} activeOpacity={0.5} style={styles.iconButton}>
                <Text style={[styles.headerIcon, { color: '#fff' }]}>{icon}</Text>
                {icon === '🔔' && <View style={styles.notifBadge}><Text style={styles.notifText}>1</Text></View>}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.locationSection}>
            <TouchableOpacity onPress={() => setShowAddressMenu(!showAddressMenu)} style={styles.addressBox}>
              <Text style={[styles.locationText, { color: '#fff' }]}>📍 Dikirim ke <Text style={{ fontWeight: 'bold' }}>{selectedAddress} ⌄</Text></Text>
            </TouchableOpacity>

            {showAddressMenu && (
              <View style={[styles.dropdownMenu, { elevation: 10 }]}>
                {['Rumah Denis Alwan (Utama)', 'Kantor Tokopedia', 'Alamat Lainnya'].map((addr) => (
                  <TouchableOpacity key={addr} onPress={() => { setSelectedAddress(addr); setShowAddressMenu(false); }} style={styles.dropdownItem}>
                    <Text style={{ fontSize: 14, color: '#333' }}>{addr}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.balanceContainer}>
              {[{ i: '🪙', v: 'Rp99.999' }, { i: '⚡', v: 'Diskon 9.9%' }, { i: '⭐', v: 'Silver' }].map((item, idx) => (
                <View key={idx} style={styles.balanceItem}>
                  <Text style={styles.largeIcon}>{item.i}</Text>
                  <Text style={styles.balanceValue}>{item.v}</Text>
                </View>
              ))}
            </View>
          </View>

          <FlatList 
            ref={bannerRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            data={infiniteBanners}
            renderItem={({ item }) => (
              <View style={styles.bannerWrapper}>
                <Image source={item} style={styles.bannerImg} resizeMode="stretch" />
              </View>
            )}
            keyExtractor={(_, index) => `banner-${index}`}
            onMomentumScrollEnd={(e) => handleInfiniteScroll(e, bannerRef, 2)}
          />

          <View style={styles.menuGridContainer}>
            {[
              { n: 'Promo', c: '#E8F5E9', i: '🎁' }, { n: 'Murah', c: '#FFF3E0', i: '💰' },
              { n: 'Lokal', c: '#E3F2FD', i: '🇮🇩' }, { n: 'Card', c: '#F3E5F5', i: '💳' },
              { n: 'Top-up', c: '#E0F2F1', i: '📱' }, { n: 'Fashion', c: '#FCE4EC', i: '👕' },
              { n: 'Elektronik', c: '#EFEBE9', i: '💻' }, { n: 'Olahraga', c: '#F1F8E9', i: '⚽' },
              { n: 'Seru', c: '#FFFDE7', i: '🎮' }, { n: 'Semua', c: '#FAFAFA', i: '✨' }
            ].map((item, i) => (
              <View key={i} style={styles.menuBox}>
                <View style={[styles.menuCircle, { backgroundColor: item.c }]}>
                  <Text style={{ fontSize: 24 }}>{item.i}</Text>
                </View>
                <Text style={[styles.menuTitle, { color: '#fff' }]}>{item.n}</Text>
              </View>
            ))}
          </View>

          <View style={styles.carouselContainer}>
            <Text style={[styles.sectionTitle, { color: '#fff' }]}>🔥 Produk Bulan Ini</Text>
            <FlatList 
              ref={topRatedRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={infiniteTopRated}
              keyExtractor={(_, index) => `toprated-${index}`}
              getItemLayout={(_, index) => ({
                length: 132,
                offset: 132 * index,
                index,
              })}
              renderItem={({ item }) => (
                <View style={styles.carouselCard}>
                  <Image source={{ uri: item.image }} style={styles.carouselImg} resizeMode="contain" />
                  <Text style={styles.carouselPrice}>${item.price}</Text>
                  <Text style={{ fontSize: 10, color: '#f39c12' }}>⭐ {item.rating.rate}</Text>
                </View>
              )}
            />
          </View>

          <View style={styles.exploreTab}>
            {['For You', 'Technology', 'Shirts'].map(tab => (
              <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={activeTab === tab ? styles.tabItemActive : styles.tabItem}>
                <Text style={activeTab === tab ? styles.tabTextActive : [styles.tabText, {color: '#fff'}]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.productBackground}>
            <View style={styles.productGrid}>
              {filteredData.length > 0 ? (
                filteredData.map((item) => {
                  const isLiked = likedItems.includes(item.id);
                  return (
                    <Pressable key={item.id} onPress={() => router.push({ pathname: "/detailProducts", params: { product: JSON.stringify(item) } })} style={styles.productCard}>
                      <View style={styles.imageContainer}>
                        <Image source={{ uri: item.image }} style={styles.cardImg} resizeMode="contain" />
                      </View>
                      <View style={styles.cardContent}>
                        <Text numberOfLines={2} style={styles.productName}>{item.title}</Text>
                        <Text style={styles.cardRating}>⭐ {item.rating.rate}</Text>
                        <Text style={styles.priceValue}>${item.price}</Text>
                        <View style={styles.actionRow}>
                          <TouchableOpacity onPress={() => toggleLike(item.id)} style={[styles.likeBtn, { backgroundColor: isLiked ? '#fff1f1' : '#f9f9f9', borderColor: isLiked ? '#ff4d4f' : '#eee' }]}>
                            <Text>{isLiked ? '❤️' : '🖤'}</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={styles.addBtn}><Text style={styles.addBtnText}>Add</Text></TouchableOpacity>
                        </View>
                      </View>
                    </Pressable>
                  );
                })
              ) : (
                <View style={{ width: '100%', alignItems: 'center', marginTop: 20 }}>
                  <Text style={{ color: '#fff', fontSize: 14 }}>Produk Tidak Ditemukan...</Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  topHeader: { flexDirection: 'row', paddingHorizontal: 15, paddingVertical: 12, alignItems: 'center' },
  searchContainer: { flex: 1, height: 40, backgroundColor: '#fff', borderRadius: 8, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
  textInput: { flex: 1, fontSize: 13, color: '#333', marginLeft: 8 },
  headerIconWrapper: { flexDirection: 'row', marginLeft: 12, gap: 15 },
  headerIcon: { fontSize: 22 },
  iconButton: { padding: 2 },
  notifBadge: { position: 'absolute', right: -5, top: -5, backgroundColor: '#ff4d4f', borderRadius: 10, width: 16, height: 16, justifyContent: 'center', alignItems: 'center' },
  notifText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  locationSection: { padding: 15, zIndex: 100 },
  addressBox: { paddingVertical: 5 },
  locationText: { fontSize: 13 },
  dropdownMenu: { backgroundColor: '#fff', borderRadius: 8, padding: 10, position: 'absolute', top: 45, left: 15, width: 220, elevation: 10, shadowColor: '#000', shadowOpacity: 0.2, zIndex: 999 },
  dropdownItem: { paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  balanceContainer: { flexDirection: 'row', marginTop: 15, backgroundColor: '#fff', padding: 20, borderRadius: 12, elevation: 4 },
  balanceItem: { flex: 1, alignItems: 'center', borderRightWidth: 1, borderRightColor: '#f0f0f0' },
  largeIcon: { fontSize: 32, marginBottom: 5 },
  balanceValue: { fontSize: 11, fontWeight: 'bold', color: '#333' },
  bannerWrapper: { width: windowWidth, paddingHorizontal: 15, marginVertical: 10 },
  bannerImg: { width: windowWidth - 30, height: 150, borderRadius: 12 },
  menuGridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 10, marginVertical: 15 },
  menuBox: { width: '20%', alignItems: 'center', marginBottom: 20 },
  menuCircle: { width: 50, height: 50, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 8, elevation: 3 },
  menuTitle: { fontSize: 10, textAlign: 'center', fontWeight: '500' },
  carouselContainer: { padding: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  carouselCard: { backgroundColor: '#fff', padding: 12, borderRadius: 12, marginRight: 12, width: 120, alignItems: 'center', elevation: 3 },
  carouselImg: { width: 80, height: 80, marginBottom: 8 },
  carouselPrice: { fontWeight: 'bold', color: '#03AC0E', fontSize: 14 },
  exploreTab: { flexDirection: 'row', paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)' },
  tabItemActive: { paddingVertical: 12, borderBottomWidth: 3, borderBottomColor: '#fff', marginRight: 25 },
  tabItem: { paddingVertical: 12, marginRight: 25 },
  tabTextActive: { fontWeight: 'bold', color: '#fff', fontSize: 15 },
  tabText: { fontSize: 15 },
  productBackground: { padding: 12, paddingBottom: 10 },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  productCard: { backgroundColor: '#fff', width: cardWidth, borderRadius: 12, marginBottom: 15, elevation: 3, overflow: 'hidden' },
  imageContainer: { padding: 10, height: 150, backgroundColor: '#fff' },
  cardImg: { width: '100%', height: '100%' },
  cardContent: { padding: 10 },
  productName: { fontSize: 12, fontWeight: '600', height: 35, color: '#333' },
  cardRating: { fontSize: 10, color: '#f39c12', marginVertical: 2 },
  priceValue: { fontSize: 16, fontWeight: 'bold', marginVertical: 5, color: '#03AC0E' },
  actionRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  likeBtn: { padding: 8, borderRadius: 8, borderWidth: 1, marginRight: 8 },
  addBtn: { flex: 1, backgroundColor: '#03AC0E', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});