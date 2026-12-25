import Buton from '../components/Buton';
import BosDurum from '../components/BosDurum';

// 3-4. gün: takım Context'ten okunacak, puan burada gösterilecek.
export default function TakimimEkrani({ navigation }) {
  return (
    <BosDurum baslik="Takımın boş" aciklama="Karakterler sekmesinden ilk kahramanını seç.">
      <Buton baslik="Karakterlere git" onPress={() => navigation.navigate('Karakterler')} />
    </BosDurum>
  );
}
