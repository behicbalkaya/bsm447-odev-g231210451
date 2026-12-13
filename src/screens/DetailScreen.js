import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  formatChangePercent,
  formatCompactTry,
  formatTryPrice,
} from '../utils/formatters';
import { isCoinSaved, removeCoin, saveCoin } from '../utils/storage';

function InfoRow({ label, value, valueColor }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, valueColor && { color: valueColor }]}>
        {value}
      </Text>
    </View>
  );
}

export default function DetailScreen({ route }) {
  const coin = route.params?.coin;
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkSavedStatus() {
      if (!coin?.id) {
        return;
      }
      const status = await isCoinSaved(coin.id);
      if (active) {
        setSaved(status);
      }
    }

    checkSavedStatus();
    return () => {
      active = false;
    };
  }, [coin?.id]);

  if (!coin) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Kripto para bilgisi bulunamadı.</Text>
      </View>
    );
  }

  const handleToggleSave = async () => {
    if (saving) {
      return;
    }

    try {
      setSaving(true);
      if (saved) {
        await removeCoin(coin.id);
        setSaved(false);
      } else {
        await saveCoin(coin);
        setSaved(true);
      }
    } finally {
      setSaving(false);
    }
  };

  const change = formatChangePercent(coin.price_change_percentage_24h);
  const badgeBackground =
    change.isPositive === true
      ? '#dcfce7'
      : change.isPositive === false
        ? '#fee2e2'
        : '#f1f5f9';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          {coin.image ? (
            <Image source={{ uri: coin.image }} style={styles.logo} />
          ) : (
            <View style={[styles.logo, styles.logoPlaceholder]}>
              <Text style={styles.logoPlaceholderText}>
                {(coin.symbol || coin.name || '?').charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          <View style={styles.titleBlock}>
            <Text style={styles.name}>{coin.name}</Text>
            <Text style={styles.symbol}>
              {(coin.symbol || '').toUpperCase()}
            </Text>
          </View>
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>#{coin.market_cap_rank ?? '-'}</Text>
          </View>
        </View>

        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Güncel Fiyat</Text>
          <Text style={styles.price}>{formatTryPrice(coin.current_price)}</Text>
          <View
            style={[styles.changeBadge, { backgroundColor: badgeBackground }]}
          >
            <Text style={[styles.changeBadgeText, { color: change.color }]}>
              24s Değişim: {change.text}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Piyasa Verileri (24 Saat)</Text>

        <InfoRow label="24s En Yüksek" value={formatTryPrice(coin.high_24h)} />
        <View style={styles.divider} />

        <InfoRow label="24s En Düşük" value={formatTryPrice(coin.low_24h)} />
        <View style={styles.divider} />

        <InfoRow
          label="24s Değişim"
          value={change.text}
          valueColor={change.color}
        />
        <View style={styles.divider} />

        <InfoRow
          label="Piyasa Değeri"
          value={formatCompactTry(coin.market_cap)}
        />
        <View style={styles.divider} />

        <InfoRow
          label="Toplam Hacim (24s)"
          value={formatCompactTry(coin.total_volume)}
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          saved ? styles.removeButton : styles.addButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleToggleSave}
        disabled={saving}
      >
        <Ionicons
          name={saved ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color="#ffffff"
        />
        <Text style={styles.saveButtonText}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 15,
    color: '#64748b',
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 14,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 12,
    backgroundColor: '#f1f5f9',
  },
  logoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoPlaceholderText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#475569',
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  symbol: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 2,
  },
  rankBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  rankText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  priceSection: {
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 14,
  },
  priceLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 4,
  },
  price: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  changeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  changeBadgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  addButton: {
    backgroundColor: '#0f172a',
  },
  removeButton: {
    backgroundColor: '#dc2626',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
