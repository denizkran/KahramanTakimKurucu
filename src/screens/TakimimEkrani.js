import Buton from '../components/Buton';
import BosDurum from '../components/BosDurum';
import { KAPASITE } from '../constants/takimKurali';
import { useTakim } from '../context/TakimContext';

// 4. gün: takımdaki karakterler, "Çıkar" butonları ve takım puanı eklenecek.
export default function TakimimEkrani({ navigation }) {
  const { takim } = useTakim();
  const bos = takim.length === 0;

  return (
    <BosDurum
      baslik={bos ? 'Takımın boş' : `Takımında ${takim.length} / ${KAPASITE} karakter var`}
      aciklama={
        bos
          ? 'Karakterler sekmesinden ilk kahramanını seç.'
          : 'Eklemek ya da çıkarmak için karakterin sayfasını aç.'
      }
    >
      <Buton baslik="Karakterlere git" onPress={() => navigation.navigate('Karakterler')} />
    </BosDurum>
  );
}
