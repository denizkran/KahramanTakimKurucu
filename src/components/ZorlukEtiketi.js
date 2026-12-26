import { StyleSheet, Text, View } from 'react-native';
import { fontlar, renkler, zorlukRenkleri } from '../theme/tema';

export default function ZorlukEtiketi({ zorluk }) {
  return (
    <View style={[styles.etiket, { backgroundColor: zorlukRenkleri[zorluk] ?? renkler.soluk }]}>
      <Text style={styles.yazi}>{zorluk}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  etiket: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  yazi: { fontFamily: fontlar.etiket, fontSize: 15, color: '#FFFFFF' },
});
