import BosDurum from '../components/BosDurum';
import { useKarakterler } from '../context/KarakterContext';

// 3. gün: görsel, stat barları ve "Takıma Ekle / Çıkar" butonu eklenecek.
export default function KarakterDetayEkrani({ route }) {
  const { id } = route.params;
  const { karakterler } = useKarakterler();

  // Yeni istek yok: karakter, daha önce çekilen veri içinden bulunur.
  const karakter = karakterler.find((k) => k.id === id);

  if (!karakter) {
    return <BosDurum baslik="Karakter bulunamadı" aciklama="Listeye dönüp tekrar dene." />;
  }

  return <BosDurum baslik={karakter.name} aciklama={karakter.description} />;
}
