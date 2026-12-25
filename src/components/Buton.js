import { Pressable, StyleSheet, Text } from 'react-native';
import { fontlar, renkler } from '../theme/tema';

// tur: 'ana' (sarı) | 'koyu' | 'cizgili'
export default function Buton({ baslik, onPress, tur = 'ana', pasif = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pasif}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.buton,
        styles[tur],
        pressed && styles.basili,
        pasif && styles.pasif,
      ]}
    >
      <Text style={[styles.yazi, tur === 'koyu' && styles.acikYazi]}>{baslik}</Text>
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
  basili: { opacity: 0.75 },
  pasif: { opacity: 0.4 },
  yazi: { fontFamily: fontlar.baslik, fontSize: 21, color: renkler.murekkep },
  acikYazi: { color: renkler.zemin },
});
