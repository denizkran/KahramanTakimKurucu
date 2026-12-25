import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SekmeNavigator from './SekmeNavigator';
import KarsilamaEkrani from '../screens/KarsilamaEkrani';
import KarakterDetayEkrani from '../screens/KarakterDetayEkrani';
import { fontlar, renkler } from '../theme/tema';

const Stack = createNativeStackNavigator();

// Karşılama -> Sekmeler (Karakterler, Takımım) -> Karakter Detay
export default function AnaStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: renkler.zemin },
        headerTintColor: renkler.murekkep,
        headerTitleStyle: { fontFamily: fontlar.baslik, fontSize: 22 },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: renkler.zemin },
      }}
    >
      <Stack.Screen name="Karsilama" component={KarsilamaEkrani} options={{ headerShown: false }} />
      <Stack.Screen name="Sekmeler" component={SekmeNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="KarakterDetay"
        component={KarakterDetayEkrani}
        options={{ title: 'Karakter', headerBackTitle: 'Geri' }}
      />
    </Stack.Navigator>
  );
}
