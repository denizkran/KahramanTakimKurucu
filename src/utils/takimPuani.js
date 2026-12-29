import { STATLAR } from '../constants/statlar';
import { AGIRLIKLI_STAT } from '../constants/takimKurali';

// Takım Puanı = takımın dört stat toplamı + ağırlıklı statın toplamı
// Örnek: Aelthos + Lyra + Ignis -> 710 + 235 (power) = 945
export function takimPuaniHesapla(uyeler) {
  let statToplami = 0;
  let agirlikliToplam = 0;

  uyeler.forEach((uye) => {
    STATLAR.forEach(({ anahtar }) => {
      statToplami += uye.stats[anahtar];
    });
    agirlikliToplam += uye.stats[AGIRLIKLI_STAT];
  });

  return { statToplami, agirlikliToplam, puan: statToplami + agirlikliToplam };
}
