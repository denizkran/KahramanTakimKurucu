import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { KAPASITE } from '../constants/takimKurali';

const KAYIT_ANAHTARI = 'takim';

const TakimContext = createContext(null);

// Takımda karakterlerin tamamı değil, sadece id'leri tutulur: [1, 3]
export function TakimProvider({ children }) {
  const [takim, setTakim] = useState([]);
  const [kayitOkundu, setKayitOkundu] = useState(false);

  // Uygulama açılınca kayıtlı takımı geri yükle.
  useEffect(() => {
    const kaydiOku = async () => {
      try {
        const kayit = await AsyncStorage.getItem(KAYIT_ANAHTARI);
        if (kayit) setTakim(JSON.parse(kayit));
      } catch (e) {
        console.warn('Kayıtlı takım okunamadı', e);
      } finally {
        setKayitOkundu(true);
      }
    };

    kaydiOku();
  }, []);

  // Takım her değiştiğinde kaydet. Kayıt okunmadan yazılırsa
  // boş liste eski takımın üzerine yazılır, o yüzden önce okunması beklenir.
  useEffect(() => {
    if (!kayitOkundu) return;
    AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(takim)).catch((e) =>
      console.warn('Takım kaydedilemedi', e)
    );
  }, [takim, kayitOkundu]);

  const takimdaMi = (id) => takim.includes(id);
  const takimDolu = takim.length >= KAPASITE;

  const ekle = (id) => {
    setTakim((onceki) => {
      // Aynı karakter iki kez eklenemez, kapasite aşılamaz.
      if (onceki.includes(id) || onceki.length >= KAPASITE) return onceki;
      return [...onceki, id];
    });
  };

  const cikar = (id) => setTakim((onceki) => onceki.filter((takimId) => takimId !== id));

  return (
    <TakimContext.Provider value={{ takim, kayitOkundu, takimDolu, takimdaMi, ekle, cikar }}>
      {children}
    </TakimContext.Provider>
  );
}

export const useTakim = () => useContext(TakimContext);
