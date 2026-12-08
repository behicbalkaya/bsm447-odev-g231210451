import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function RecentSearches({ searches, activeQuery, onSelect }) {
  if (!searches || searches.length === 0) {
    return null;
  }

  const normalizedActive = (activeQuery || '').trim().toLocaleLowerCase('tr-TR');

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Son aramalar</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.chipsRow}
      >
        {searches.map((term) => {
          const isActive =
            normalizedActive !== '' &&
            term.toLocaleLowerCase('tr-TR') === normalizedActive;

          return (
            <Pressable
              key={term}
              style={({ pressed }) => [
                styles.chip,
                isActive && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
              onPress={() => onSelect(term)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {term}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 14,
    paddingBottom: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 6,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chipActive: {
    backgroundColor: '#0f172a',
  },
  chipPressed: {
    opacity: 0.75,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1e293b',
  },
  chipTextActive: {
    color: '#ffffff',
  },
});
