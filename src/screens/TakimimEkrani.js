import { FlatList, StyleSheet } from 'react-native';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import KarakterKarti from '../components/KarakterKarti';
import PuanKarti from '../components/PuanKarti';
import Yukleniyor from '../components/Yukleniyor';
import { useKarakterler } from '../context/KarakterContext';
import { useTakim } from '../context/TakimContext';

export default function TakimimEkrani({ navigation }) {
  const { karakterler, yukleniyor, hata, tekrarDene } = useKarakterler();
  const { takim, kayitOkundu, cikar } = useTakim();

  if (yukleniyor || !kayitOkundu) return <Yukleniyor />;

  if (hata) {
    return (
      <BosDurum baslik="Bir sorun oldu" aciklama={hata}>
        <Buton baslik="Tekrar dene" onPress={tekrarDene} />
      </BosDurum>
    );
  }

  // Takımda sadece id'ler var; bilgiler daha önce çekilen veriden bulunur.
  const uyeler = takim.map((id) => karakterler.find((k) => k.id === id)).filter(Boolean);

  if (uyeler.length === 0) {
    return (
      <BosDurum baslik="Takımın boş" aciklama="Karakterler sekmesinden ilk kahramanını seç.">
        <Buton baslik="Karakterlere git" onPress={() => navigation.navigate('Karakterler')} />
      </BosDurum>
    );
  }

  return (
    <FlatList
      data={uyeler}
      keyExtractor={(karakter) => String(karakter.id)}
      ListHeaderComponent={<PuanKarti uyeler={uyeler} />}
      renderItem={({ item }) => (
        <KarakterKarti
          karakter={item}
          onPress={() => navigation.navigate('KarakterDetay', { id: item.id })}
        >
          <Buton kucuk tur="cizgili" baslik="Çıkar" onPress={() => cikar(item.id)} />
        </KarakterKarti>
      )}
      contentContainerStyle={styles.liste}
    />
  );
}

const styles = StyleSheet.create({
  liste: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24, gap: 12 },
});
