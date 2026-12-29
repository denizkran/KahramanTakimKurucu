import { StyleSheet, Text, View } from 'react-native';
import { STATLAR } from '../constants/statlar';
import { AGIRLIKLI_STAT, KAPASITE } from '../constants/takimKurali';
import { fontlar, renkler } from '../theme/tema';
import { takimPuaniHesapla } from '../utils/takimPuani';

const agirlikliAd = STATLAR.find((stat) => stat.anahtar === AGIRLIKLI_STAT).ad;

export default function PuanKarti({ uyeler }) {
  const { statToplami, agirlikliToplam, puan } = takimPuaniHesapla(uyeler);

  return (
    <View style={styles.kart}>
      <View style={styles.satir}>
        <Text style={styles.baslik}>Takım puanı</Text>
        <Text style={styles.sayi}>
          {uyeler.length} / {KAPASITE}
        </Text>
      </View>
      <View style={[styles.satir, styles.altSatir]}>
        <Text style={styles.puan}>{puan}</Text>
        <View>
          <Text style={styles.detay}>Stat toplamı {statToplami}</Text>
          <Text style={styles.detay}>
            {agirlikliAd} +{agirlikliToplam}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kart: { padding: 20, borderRadius: 14, backgroundColor: renkler.murekkep },
  satir: { flexDirection: 'row', justifyContent: 'space-between' },
  altSatir: { alignItems: 'flex-end', marginTop: 4 },
  baslik: { fontFamily: fontlar.etiket, fontSize: 18, color: '#C9D3CB' },
  sayi: { fontFamily: fontlar.baslik, fontSize: 18, color: renkler.zemin },
  puan: { fontFamily: fontlar.baslik, fontSize: 64, lineHeight: 68, color: renkler.sari },
  detay: { fontSize: 15, lineHeight: 23, color: '#C9D3CB', textAlign: 'right' },
});
