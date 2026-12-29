# Kahraman Takım Kurucu

DOT311 Mobil Uygulama Geliştirme I, final projesi. React Native ve Expo ile yapıldı.

- **Ad:** Deniz Kıran
- **Numara:** 241000110201
- **Kişisel kural:** Son hane 1. Takım kapasitesi 3, ağırlıklı stat power
- **Figma:** https://www.figma.com/design/7byx44a4GQXkBEWuFKwfMT/Kahraman-Tak%C4%B1m-Kurucu

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda Expo Go ile QR kodu okut ya da tarayıcı için `w` tuşuna bas.

## Klasörler

| Klasör | İçerik |
| :--- | :--- |
| `src/navigation` | Stack ve Tab navigator |
| `src/screens` | Karşılama, Karakter Listesi, Karakter Detay, Takımım |
| `src/components` | Tekrar kullanılan bileşenler |
| `src/context` | Karakter verisi (tek fetch) ve takım (AsyncStorage ile kayıtlı) |
| `src/utils` | Takım puanı hesabı, arama için metin sadeleştirme |
| `src/theme` | Renkler ve yazı tipleri |
| `src/constants` | Kişisel takım kuralı, stat listesi |
| `figma` | Figma'ya aktarılan ekran taslakları (SVG) |

## Yapay zekâdan yararlanılan kısımlar

- Proje kurulumu, navigasyon iskeleti, `Buton` ve `BosDurum` bileşenleri (Claude)
- Logo, karşılama arka planı ve Figma ekran taslakları (Claude)
- Veri çekme (`KarakterContext`), karakter kartı, liste, arama ve rol filtresi (Claude)
- Karakter detay ekranı, `StatBari`, takım yönetimi (`TakimContext`) ve AsyncStorage kaydı (Claude)
- Takımım ekranı, `PuanKarti` ve takım puanı hesabı (Claude)
