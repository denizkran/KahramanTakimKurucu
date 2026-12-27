import { StyleSheet, Text, View } from 'react-native';
import { fontlar, renkler } from '../theme/tema';

const EN_YUKSEK = 100;

export default function StatBari({ ad, deger, renk }) {
  return (
    <View>
      <View style={styles.ustSatir}>
        <Text style={styles.ad}>{ad}</Text>
        <Text style={styles.deger}>{deger}</Text>
      </View>
      <View style={styles.zemin}>
        <View
          style={[styles.dolu, { width: `${(deger / EN_YUKSEK) * 100}%`, backgroundColor: renk }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ustSatir: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  ad: { fontFamily: fontlar.etiket, fontSize: 19, color: renkler.murekkep },
  deger: { fontFamily: fontlar.baslik, fontSize: 19, color: renkler.murekkep },
  zemin: { height: 12, borderRadius: 6, backgroundColor: renkler.cizgi, overflow: 'hidden' },
  dolu: { height: '100%', borderRadius: 6 },
});
