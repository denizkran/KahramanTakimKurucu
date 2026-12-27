import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  BarlowCondensed_600SemiBold,
  BarlowCondensed_700Bold,
} from '@expo-google-fonts/barlow-condensed';

import { KarakterProvider } from './src/context/KarakterContext';
import { TakimProvider } from './src/context/TakimContext';
import AnaStack from './src/navigation/AnaStack';

export default function App() {
  const [fontlarHazir, fontHatasi] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
  });

  // Font gelene kadar bekle; yüklenemezse sistem fontuyla devam et.
  if (!fontlarHazir && !fontHatasi) return null;

  return (
    <SafeAreaProvider>
      <KarakterProvider>
        <TakimProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <AnaStack />
          </NavigationContainer>
        </TakimProvider>
      </KarakterProvider>
    </SafeAreaProvider>
  );
}
