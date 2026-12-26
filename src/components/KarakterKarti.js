import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import ZorlukEtiketi from './ZorlukEtiketi';
import { fontlar, renkler, zorlukRenkleri } from '../theme/tema';

export default function KarakterKarti({ karakter, onPress, takimda = false }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.kart, pressed && styles.basili]}
    >
      <Image source={{ uri: karakter.image }} style={styles.gorsel} />

      <View style={styles.bilgi}>
        <Text style={styles.ad} numberOfLines={1}>
          {karakter.name}
        </Text>
        <Text style={styles.rol}>{karakter.role}</Text>
        <View style={styles.altSatir}>
          <ZorlukEtiketi zorluk={karakter.difficulty} />
          {takimda && <Text style={styles.takimda}>Takımda</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    gap: 14,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: renkler.cizgi,
    backgroundColor: renkler.kart,
  },
  basili: { opacity: 0.75 },
  gorsel: { width: 92, height: 92, borderRadius: 8, backgroundColor: renkler.cizgi },
  bilgi: { flex: 1, justifyContent: 'center' },
  ad: { fontFamily: fontlar.baslik, fontSize: 23, color: renkler.murekkep },
  rol: { fontSize: 15, color: renkler.soluk, marginTop: 1, marginBottom: 8 },
  altSatir: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  takimda: { fontFamily: fontlar.etiket, fontSize: 16, color: zorlukRenkleri.Kolay },
});
