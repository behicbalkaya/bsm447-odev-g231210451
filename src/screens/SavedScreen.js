import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import CoinCard from '../components/CoinCard';
import { getSavedCoins } from '../utils/storage';

export default function SavedScreen({ navigation }) {
  const [savedCoins, setSavedCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadSaved() {
        const list = await getSavedCoins();
        if (active) {
          setSavedCoins(list);
          setLoading(false);
        }
      }

      loadSaved();
      return () => {
        active = false;
      };
    }, [])
  );

  const handleSelectCoin = (coin) => {
    navigation.navigate('Detail', { coin });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

  if (savedCoins.length === 0) {
    return (
      <View style={styles.center}>
        <Ionicons name="bookmark-outline" size={48} color="#94a3b8" />
        <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
        <Text style={styles.emptySubtitle}>
          Liste ekranından bir kripto para seçip Detay sayfasındaki &quot;Kaydet&quot;
          düğmesiyle buraya ekleyebilirsiniz.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedCoins}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CoinCard coin={item} onPress={handleSelectCoin} />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  listContent: {
    paddingVertical: 8,
  },
  center: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 12,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
});
