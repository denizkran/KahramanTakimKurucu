import { createContext, useContext, useEffect, useState } from 'react';

const API_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

const KarakterContext = createContext(null);

// Veri burada bir kez çekilir. Liste, detay ve takım ekranları aynı veriyi
// buradan okur, tekrar istek atmaz.
export function KarakterProvider({ children }) {
  const [karakterler, setKarakterler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [deneme, setDeneme] = useState(0);

  useEffect(() => {
    const veriyiCek = async () => {
      setYukleniyor(true);
      setHata(null);
      try {
        const cevap = await fetch(API_URL);
        if (!cevap.ok) throw new Error(`Sunucu ${cevap.status} döndürdü`);
        setKarakterler(await cevap.json());
      } catch (e) {
        setHata('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        setYukleniyor(false);
      }
    };

    veriyiCek();
  }, [deneme]); // İlk açılışta bir kez; sadece "Tekrar dene" ile yeniden çalışır.

  const tekrarDene = () => setDeneme(deneme + 1);

  return (
    <KarakterContext.Provider value={{ karakterler, yukleniyor, hata, tekrarDene }}>
      {children}
    </KarakterContext.Provider>
  );
}

export const useKarakterler = () => useContext(KarakterContext);
