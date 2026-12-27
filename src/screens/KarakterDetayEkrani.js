import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import StatBari from '../components/StatBari';
import ZorlukEtiketi from '../components/ZorlukEtiketi';
import { STATLAR } from '../constants/statlar';
import { KAPASITE } from '../constants/takimKurali';
import { useKarakterler } from '../context/KarakterContext';
import { useTakim } from '../context/TakimContext';
import { fontlar, renkler } from '../theme/tema';

export default function KarakterDetayEkrani({ route }) {
  const { id } = route.params;
  const { karakterler } = useKarakterler();
  const { kayitOkundu, takimDolu, takimdaMi, ekle, cikar } = useTakim();
  const bosluk = useSafeAreaInsets();

  // Yeni istek yok: karakter, daha önce çekilen veri içinden bulunur.
  const karakter = karakterler.find((k) => k.id === id);

  if (!karakter) {
    return <BosDurum baslik="Karakter bulunamadı" aciklama="Listeye dönüp tekrar dene." />;
  }

  const takimda = takimdaMi(id);

  return (
    <View style={styles.ekran}>
      <ScrollView contentContainerStyle={styles.icerik}>
        <Image source={{ uri: karakter.image }} style={styles.gorsel} />

        <Text style={styles.ad}>{karakter.name}</Text>
        <View style={styles.rolSatiri}>
          <Text style={styles.rol}>{karakter.role}</Text>
          <ZorlukEtiketi zorluk={karakter.difficulty} />
        </View>
        <Text style={styles.aciklama}>{karakter.description}</Text>

        <View style={styles.statlar}>
          {STATLAR.map(({ anahtar, ad }) => (
            <StatBari
              key={anahtar}
              ad={ad}
              deger={karakter.stats[anahtar]}
              renk={renkler[anahtar]}
            />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.altBar, { paddingBottom: bosluk.bottom + 14 }]}>
        {takimda ? (
          <Buton tur="cizgili" baslik="Takımdan Çıkar" onPress={() => cikar(id)} />
        ) : (
          <Buton
            baslik={takimDolu ? `Takım dolu (${KAPASITE}/${KAPASITE})` : 'Takıma Ekle'}
            pasif={takimDolu || !kayitOkundu}
            onPress={() => ekle(id)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1 },
  icerik: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24 },
  gorsel: { width: '100%', height: 250, borderRadius: 14, backgroundColor: renkler.cizgi },
  ad: { fontFamily: fontlar.baslik, fontSize: 36, color: renkler.murekkep, marginTop: 16 },
  rolSatiri: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  rol: { fontSize: 16, color: renkler.soluk },
  aciklama: { fontSize: 16, lineHeight: 23, color: renkler.murekkep, marginTop: 12 },
  altBar: {
    paddingHorizontal: 24,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: renkler.cizgi,
    backgroundColor: renkler.zemin,
  },
  statlar: { gap: 14, marginTop: 20 },
});
