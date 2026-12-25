import BosDurum from '../components/BosDurum';

// 3. gün: karakter, daha önce çekilen veri içinden bu id ile bulunacak.
export default function KarakterDetayEkrani({ route }) {
  const { id } = route.params;

  return <BosDurum baslik={`Karakter #${id}`} aciklama="Bu sayfaya params ile yalnızca id geldi." />;
}
