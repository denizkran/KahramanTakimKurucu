import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { fontlar, renkler } from '../theme/tema';

export default function Yukleniyor() {
  return (
    <View style={styles.kutu}>
      <ActivityIndicator size="large" color={renkler.murekkep} />
      <Text style={styles.yazi}>Yükleniyor</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  yazi: { fontFamily: fontlar.etiket, fontSize: 20, color: renkler.soluk },
});
