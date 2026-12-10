import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_COINS_KEY = '@bsm447_saved_coins';
const RECENT_SEARCHES_KEY = '@bsm447_recent_searches';

export async function getSavedCoins() {
  try {
    const raw = await AsyncStorage.getItem(SAVED_COINS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function isCoinSaved(coinId) {
  if (!coinId) {
    return false;
  }
  const saved = await getSavedCoins();
  return saved.some((item) => item.id === coinId);
}

export async function saveCoin(coin) {
  const saved = await getSavedCoins();
  const exists = saved.some((item) => item.id === coin.id);
  const updated = exists ? saved : [coin, ...saved];
  await AsyncStorage.setItem(SAVED_COINS_KEY, JSON.stringify(updated));
  return updated;
}

export async function removeCoin(coinId) {
  const saved = await getSavedCoins();
  const updated = saved.filter((item) => item.id !== coinId);
  await AsyncStorage.setItem(SAVED_COINS_KEY, JSON.stringify(updated));
  return updated;
}

export async function getRecentSearches() {
  try {
    const raw = await AsyncStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveRecentSearches(searches) {
  try {
    await AsyncStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
  } catch {
    // Sessizce yoksay (arama akışını kesme)
  }
}
