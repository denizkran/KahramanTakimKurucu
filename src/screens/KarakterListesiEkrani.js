import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import BosDurum from '../components/BosDurum';
import Buton from '../components/Buton';
import KarakterKarti from '../components/KarakterKarti';
import RolFiltresi from '../components/RolFiltresi';
import Yukleniyor from '../components/Yukleniyor';
import { useKarakterler } from '../context/KarakterContext';
import { useTakim } from '../context/TakimContext';
import { renkler } from '../theme/tema';
import { sadelestir } from '../utils/metin';

const TUMU = 'Tümü';

export default function KarakterListesiEkrani({ navigation }) {
  const { karakterler, yukleniyor, hata, tekrarDene } = useKarakterler();
  const { takimdaMi } = useTakim();
  const [arama, setArama] = useState('');
  const [secilenRol, setSecilenRol] = useState(TUMU);

  if (yukleniyor) return <Yukleniyor />;

  if (hata) {
    return (
      <BosDurum baslik="Bir sorun oldu" aciklama={hata}>
        <Buton baslik="Tekrar dene" onPress={tekrarDene} />
      </BosDurum>
    );
  }

  // Roller veriden çıkarılır, Set aynı rolü iki kez yazdırmaz.
  const roller = [TUMU, ...new Set(karakterler.map((k) => k.role))];

  // Bir karakterin görünmesi için iki koşul da sağlanmalı.
  const sonuclar = karakterler.filter((k) => {
    const rolUygun = secilenRol === TUMU || k.role === secilenRol;
    const adUygun = sadelestir(k.name).includes(sadelestir(arama));
    return rolUygun && adUygun;
  });

  const filtreleriTemizle = () => {
    setArama('');
    setSecilenRol(TUMU);
  };

  return (
    <View style={styles.ekran}>
      <TextInput
        style={styles.arama}
        value={arama}
        onChangeText={setArama}
        placeholder="Karakter ara"
        placeholderTextColor={renkler.soluk}
        autoCorrect={false}
        returnKeyType="search"
      />
      <RolFiltresi roller={roller} secili={secilenRol} onSec={setSecilenRol} />

      <FlatList
        style={styles.ekran}
        data={sonuclar}
        keyExtractor={(karakter) => String(karakter.id)}
        renderItem={({ item }) => (
          <KarakterKarti
            karakter={item}
            takimda={takimdaMi(item.id)}
            onPress={() => navigation.navigate('KarakterDetay', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.bos}>
            <BosDurum baslik="Sonuç yok" aciklama="Bu ada ve role uyan karakter bulunamadı.">
              <Buton tur="cizgili" baslik="Filtreleri temizle" onPress={filtreleriTemizle} />
            </BosDurum>
          </View>
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1 },
  arama: {
    height: 50,
    flexShrink: 0,
    marginHorizontal: 24,
    marginTop: 4,
    marginBottom: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: renkler.cizgi,
    backgroundColor: renkler.kart,
    fontSize: 16,
    color: renkler.murekkep,
  },
  bos: { marginHorizontal: -24 }, // BosDurum'un kendi boşluğu var
  liste: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 24, gap: 12 },
});
