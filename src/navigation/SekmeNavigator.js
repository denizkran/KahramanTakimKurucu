import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import KarakterListesiEkrani from '../screens/KarakterListesiEkrani';
import TakimimEkrani from '../screens/TakimimEkrani';
import { fontlar, renkler } from '../theme/tema';

const Tab = createBottomTabNavigator();

export default function SekmeNavigator() {
  const bosluk = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: renkler.zemin },
        headerTitleStyle: { fontFamily: fontlar.baslik, fontSize: 30, color: renkler.murekkep },
        headerTitleAlign: 'left',
        headerTitleContainerStyle: { marginLeft: 24 },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: renkler.zemin },
        tabBarActiveTintColor: renkler.murekkep,
        tabBarInactiveTintColor: renkler.soluk,
        tabBarLabelStyle: { fontFamily: fontlar.etiket, fontSize: 14 },
        tabBarStyle: {
          height: 62 + bosluk.bottom,
          backgroundColor: renkler.kart,
          borderTopColor: renkler.cizgi,
        },
      }}
    >
      <Tab.Screen
        name="Karakterler"
        component={KarakterListesiEkrani}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'people' : 'people-outline'} color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Takimim"
        component={TakimimEkrani}
        options={{
          title: 'Takımım',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'shield' : 'shield-outline'} color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
