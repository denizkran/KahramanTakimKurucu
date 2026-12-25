import { StyleSheet, Text, View } from 'react-native';
import { fontlar, renkler } from '../theme/tema';

// İçerik yokken gösterilen mesaj. children: altına konacak buton (isteğe bağlı)
export default function BosDurum({ baslik, aciklama, children }) {
  return (
    <View style={styles.kutu}>
      <Text style={styles.baslik}>{baslik}</Text>
      <Text style={styles.aciklama}>{aciklama}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  baslik: { fontFamily: fontlar.baslik, fontSize: 28, color: renkler.murekkep },
  aciklama: { fontSize: 16, lineHeight: 23, color: renkler.soluk, marginBottom: 8 },
});
