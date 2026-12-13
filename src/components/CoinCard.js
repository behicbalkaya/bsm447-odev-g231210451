import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { formatChangePercent, formatTryPrice } from '../utils/formatters';

export default function CoinCard({ coin, onPress }) {
  const change = formatChangePercent(coin.price_change_percentage_24h);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(coin)}
    >
      <Text style={styles.rank}>#{coin.market_cap_rank ?? '-'}</Text>

      {coin.image ? (
        <Image source={{ uri: coin.image }} style={styles.logo} />
      ) : (
        <View style={[styles.logo, styles.logoPlaceholder]}>
          <Text style={styles.logoPlaceholderText}>
            {(coin.symbol || coin.name || '?').charAt(0).toUpperCase()}
          </Text>
        </View>
      )}

      <View style={styles.nameContainer}>
        <Text style={styles.name} numberOfLines={1}>
          {coin.name}
        </Text>
        <Text style={styles.symbol}>
          {(coin.symbol || '').toUpperCase()}
        </Text>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>{formatTryPrice(coin.current_price)}</Text>
        <Text style={[styles.change, { color: change.color }]}>
          {change.text}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginHorizontal: 14,
    marginVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardPressed: {
    backgroundColor: '#f1f5f9',
  },
  rank: {
    width: 34,
    fontSize: 13,
    fontWeight: '700',
    color: '#64748b',
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    backgroundColor: '#f1f5f9',
  },
  logoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoPlaceholderText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#475569',
  },
  nameContainer: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  symbol: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});
