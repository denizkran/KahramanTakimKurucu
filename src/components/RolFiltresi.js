import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { fontlar, renkler } from '../theme/tema';

export default function RolFiltresi({ roller, secili, onSec }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.serit}
      contentContainerStyle={styles.icerik}
    >
      {roller.map((rol) => {
        const aktif = rol === secili;
        return (
          <Pressable
            key={rol}
            onPress={() => onSec(rol)}
            accessibilityRole="button"
            accessibilityState={{ selected: aktif }}
            style={[styles.buton, aktif && styles.aktif]}
          >
            <Text style={[styles.yazi, aktif && styles.aktifYazi]}>{rol}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  serit: { flexGrow: 0, flexShrink: 0 },
  icerik: { paddingHorizontal: 24, gap: 8 },
  buton: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: renkler.cizgi,
    backgroundColor: renkler.kart,
    justifyContent: 'center',
  },
  aktif: { backgroundColor: renkler.murekkep, borderColor: renkler.murekkep },
  yazi: { fontFamily: fontlar.etiket, fontSize: 17, color: renkler.murekkep },
  aktifYazi: { color: renkler.zemin },
});
