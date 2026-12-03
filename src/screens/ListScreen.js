import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ListScreen({ navigation }) {
  const handleTestDetail = () => {
    navigation.navigate('Detail', {
      coin: {
        id: 'bitcoin',
        name: 'Bitcoin (Test)',
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kripto Para Listesi</Text>
      <Text style={styles.subtitle}>
        CoinGecko K20-a (TL ile ilk 30) verisi sonraki adımda bağlanacaktır.
      </Text>

      <Pressable style={styles.button} onPress={handleTestDetail}>
        <Text style={styles.buttonText}>Detay Ekranını Test Et</Text>
      </Pressable>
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
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
