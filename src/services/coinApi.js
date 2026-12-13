export const COINGECKO_MARKETS_URL =
  'https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=try&page=1';

const REQUEST_TIMEOUT_MS = 15000;

export async function fetchCoins() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(COINGECKO_MARKETS_URL, {
      signal: controller.signal,
    });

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
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(
        'İstek zaman aşımına uğradı. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.'
      );
    }
    if (err.message === 'Network request failed') {
      throw new Error(
        'İnternet bağlantısı kurulamadı. Bağlantınızı kontrol edip tekrar deneyin.'
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
