import { Pressable, StyleSheet, Text } from 'react-native';
import { fontlar, renkler } from '../theme/tema';

// tur: 'ana' (sarı) | 'koyu' | 'cizgili'. kucuk: kart içindeki butonlar için
export default function Buton({ baslik, onPress, tur = 'ana', pasif = false, kucuk = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pasif}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.buton,
        styles[tur],
        kucuk && styles.kucuk,
        pressed && styles.basili,
        pasif && styles.pasif,
      ]}
    >
      <Text style={[styles.yazi, kucuk && styles.kucukYazi, tur === 'koyu' && styles.acikYazi]}>
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    minHeight: 54,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ana: { backgroundColor: renkler.sari },
  koyu: { backgroundColor: renkler.murekkep },
  cizgili: { borderWidth: 1.5, borderColor: renkler.murekkep },
  kucuk: { minHeight: 44, paddingHorizontal: 14, borderRadius: 8 },
  basili: { opacity: 0.75 },
  pasif: { opacity: 0.4 },
  yazi: { fontFamily: fontlar.baslik, fontSize: 21, color: renkler.murekkep },
  kucukYazi: { fontSize: 17 },
  acikYazi: { color: renkler.zemin },
});
