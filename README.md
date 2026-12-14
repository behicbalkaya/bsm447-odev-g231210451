# Kripto Takip TL — BSM447 Mobil Uygulama Geliştirme Dönem Ödevi

| Bilgi | Detay |
| :--- | :--- |
| **Öğrenci No** | `G231210451` |
| **Uygulama Adı** | `Kripto Takip TL` |
| **Konu ve Varyant** | `K20 · Kripto Para Takibi (CoinGecko)` — `a · TL ile ilk 30` |
| **API Adresi** | `https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=try&page=1` |
| **Ek Kural** | `8 · Son 5 arama` *(arama kutusunun altında son 5 arama çip olarak görünür; dokununca o arama yapılır)* |
| **Kalıcı Veri Yöntemi** | `AsyncStorage` (`@react-native-async-storage/async-storage`) |
| **Navigasyon** | React Navigation (`Bottom Tab Navigator` + `Native Stack Navigator`, `route.params` ile veri aktarımı) |

---

## İndirme ve Demo Bağlantıları

- **Android APK Bağlantısı (EAS Preview Build):** [Kripto Takip TL (.apk) İndir](https://expo.dev/artifacts/eas/wKU62OCARx7SnotW9_sOdeZj7hz974jqG9PTNyfdP0o.apk)
  - EAS Build Sayfası: https://expo.dev/accounts/behicbalkaya/projects/bsm447-odev-g231210451/builds/d73fdcae-bbf6-44a3-a58f-ace44b9885d3
- **Ekran Kaydı (≤ 1 dakika — 3 ekran + arama + kalıcı kayıt):** [Google Drive Ekran Kaydını İzle](https://drive.google.com/drive/folders/1oL-tpFUrEIB0UC0sGRvlY1DVHkmsWNNk?hl=tr)

---

## Ekran Görüntüleri

| Liste Ekranı *(Arama & Son 5 Arama Çipleri)* | Detay Ekranı *(24s Piyasa Verileri & Kaydet/Çıkar)* | Kaydedilenler Ekranı *(AsyncStorage Kalıcı Liste)* |
| :---: | :---: | :---: |
| ![Liste Ekranı](docs/screenshots/liste.jpg) | ![Detay Ekranı](docs/screenshots/detay.jpg) | ![Kaydedilenler Ekranı](docs/screenshots/kaydedilenler.png) |

---

## Uygulama Özellikleri

- **Liste Ekranı:** CoinGecko API'sinden açılışta tek seferde ilk 30 kripto parayı TL (`₺`) cinsinden çeker ve `FlatList` (`keyExtractor: id`) ile listeler. Sıra numarası, logo, ad, sembol, `₺` fiyatı ve 24s değişim (`▲` yeşil / `▼` kırmızı) bilgilerini gösterir.
- **Arama ve Ek Kural 8 (Son 5 Arama):** Büyük/küçük harfe duyarsız anlık arama yapar; son 5 arama arama kutusunun altında çip olarak gösterilir, dokunulduğunda o arama anında uygulanır ve `AsyncStorage` ile saklanır.
- **Detay Ekranı:** Seçilen kaydı navigasyon parametresi (`route.params`) ile alır. `high_24h`, `low_24h`, yeşil `▲` / kırmızı `▼` `price_change_percentage_24h` ve kısaltılmış (`Mn`, `Mr`, `Tn`) `market_cap` / `total_volume` değerlerini gösterir; **"Kaydet / Kaydedilenlerden çıkar"** düğmesini içerir.
- **Kaydedilenler Ekranı:** `AsyncStorage` üzerinde saklanan kripto paraları listeler; uygulama kapatılıp açıldığında kayıtlar korunur.

---

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```

Uyumluluk kontrolü:

```bash
npx expo-doctor
```
