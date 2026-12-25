import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Buton from '../components/Buton';
import { fontlar, renkler } from '../theme/tema';

export default function KarsilamaEkrani({ navigation }) {
  const bosluk = useSafeAreaInsets();

  return (
    <ImageBackground
      source={require('../../assets/karsilama-arkaplan.png')}
      style={[styles.ekran, { paddingTop: bosluk.top + 40, paddingBottom: bosluk.bottom + 28 }]}
      imageStyle={styles.arkaPlan}
      resizeMode="cover"
    >
      <Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" />

      <View style={styles.alt}>
        <Text style={styles.baslik}>Kahraman{'\n'}Takım Kurucu</Text>
        <Text style={styles.aciklama}>Karakterleri incele, statlarını karşılaştır, takımını seç.</Text>
        {/* replace: geri tuşu karşılama ekranına dönmesin */}
        <Buton baslik="Takımını Kur" onPress={() => navigation.replace('Sekmeler')} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  arkaPlan: { width: '100%', height: '100%' },
  logo: { width: 92, height: 106 },
  alt: { gap: 14 },
  baslik: { fontFamily: fontlar.baslik, fontSize: 52, lineHeight: 52, color: renkler.zemin },
  aciklama: { fontSize: 17, lineHeight: 24, color: '#C9D3CB', marginBottom: 12 },
});
