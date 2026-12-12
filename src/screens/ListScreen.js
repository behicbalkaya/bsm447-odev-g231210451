import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import CoinCard from '../components/CoinCard';
import RecentSearches from '../components/RecentSearches';
import { fetchCoins } from '../services/coinApi';
import { getRecentSearches, saveRecentSearches } from '../utils/storage';

const MAX_RECENT_SEARCHES = 5;

export default function ListScreen({ navigation }) {
  const [coins, setCoins] = useState([]);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCoins = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCoins();
      setCoins(data);
    } catch (err) {
      setError(err.message || 'Veriler alınırken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoins();
    getRecentSearches().then(setRecentSearches);
  }, []);

  const addRecentSearch = (rawTerm) => {
    const cleaned = rawTerm.trim();
    if (!cleaned) {
      return;
    }

    const lower = cleaned.toLocaleLowerCase('tr-TR');
    const withoutDuplicate = recentSearches.filter(
      (item) => item.toLocaleLowerCase('tr-TR') !== lower
    );
    const updated = [cleaned, ...withoutDuplicate].slice(0, MAX_RECENT_SEARCHES);
    setRecentSearches(updated);
    saveRecentSearches(updated);
  };

  const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');
  const filteredCoins = normalizedQuery
    ? coins.filter((coin) => {
        const name = (coin.name || '').toLocaleLowerCase('tr-TR');
        const symbol = (coin.symbol || '').toLocaleLowerCase('tr-TR');
        return (
          name.includes(normalizedQuery) || symbol.includes(normalizedQuery)
        );
      })
    : coins;

  const handleSearchSubmit = () => {
    const cleaned = query.trim();
    if (!cleaned) {
      Keyboard.dismiss();
      return;
    }

    const termToSave =
      filteredCoins.length === 1 ? filteredCoins[0].name : cleaned;
    addRecentSearch(termToSave);
    Keyboard.dismiss();
  };

  const handleSelectRecent = (term) => {
    setQuery(term);
    addRecentSearch(term);
    Keyboard.dismiss();
  };

  const handleSelectCoin = (coin) => {
    if (query.trim()) {
      addRecentSearch(coin.name);
    }
    navigation.navigate('Detail', { coin });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0f172a" />
        <Text style={styles.infoText}>Kripto paralar yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={loadCoins}>
          <Text style={styles.retryButtonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Kripto para ara (ör. Bitcoin, ETH)..."
          placeholderTextColor="#94a3b8"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearchSubmit}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        <Pressable style={styles.searchButton} onPress={handleSearchSubmit}>
          <Text style={styles.searchButtonText}>Ara</Text>
        </Pressable>
      </View>

      <RecentSearches
        searches={recentSearches}
        activeQuery={query}
        onSelect={handleSelectRecent}
      />

      <FlatList
        data={filteredCoins}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CoinCard coin={item} onPress={handleSelectCoin} />
        )}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aramanızla eşleşen kripto para bulunamadı.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0f172a',
  },
  searchButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
  },
  searchButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 12,
  },
  center: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  infoText: {
    marginTop: 12,
    fontSize: 14,
    color: '#475569',
  },
  errorText: {
    fontSize: 14,
    color: '#dc2626',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 14,
    marginTop: 32,
  },
});
