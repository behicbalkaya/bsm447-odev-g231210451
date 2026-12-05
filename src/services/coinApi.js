export const COINGECKO_MARKETS_URL =
  'https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=try&page=1';

export async function fetchCoins() {
  const response = await fetch(COINGECKO_MARKETS_URL);

  if (response.status === 429) {
    throw new Error(
      'CoinGecko istek sınırına ulaşıldı. Lütfen 1 dakika bekleyip tekrar deneyin.'
    );
  }

  if (!response.ok) {
    throw new Error(`Sunucu hatası oluştu (HTTP ${response.status}).`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Beklenmeyen veri biçimi alındı.');
  }

  return data;
}
