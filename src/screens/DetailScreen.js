import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route }) {
  const coin = route.params?.coin;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{coin?.name ?? 'Kayıt bulunamadı'}</Text>
      <Text style={styles.meta}>ID: {coin?.id ?? '-'}</Text>
      <Text style={styles.subtitle}>
        Veri navigasyon parametresi (route.params) ile aktarıldı.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
});
