import { FlatList, StyleSheet } from 'react-native';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import KarakterKarti from '../components/KarakterKarti';
import Yukleniyor from '../components/Yukleniyor';
import { useKarakterler } from '../context/KarakterContext';

export default function KarakterListesiEkrani({ navigation }) {
  const { karakterler, yukleniyor, hata, tekrarDene } = useKarakterler();

  if (yukleniyor) return <Yukleniyor />;

  if (hata) {
    return (
      <BosDurum baslik="Bir sorun oldu" aciklama={hata}>
        <Buton baslik="Tekrar dene" onPress={tekrarDene} />
      </BosDurum>
    );
  }

  return (
    <FlatList
      data={karakterler}
      keyExtractor={(karakter) => String(karakter.id)}
      renderItem={({ item }) => (
        <KarakterKarti
          karakter={item}
          onPress={() => navigation.navigate('KarakterDetay', { id: item.id })}
        />
      )}
      contentContainerStyle={styles.liste}
    />
  );
}

const styles = StyleSheet.create({
  liste: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24, gap: 12 },
});
