import Buton from '../components/Buton';
import BosDurum from '../components/BosDurum';

// 2. gün: fetch + FlatList + arama + rol filtresi buraya gelecek.
export default function KarakterListesiEkrani({ navigation }) {
  return (
    <BosDurum baslik="Liste henüz boş" aciklama="Karakterler 2. günde GitHub'daki JSON'dan gelecek.">
      <Buton
        tur="koyu"
        baslik="Detay sayfasını dene"
        onPress={() => navigation.navigate('KarakterDetay', { id: 1 })}
      />
    </BosDurum>
  );
}
