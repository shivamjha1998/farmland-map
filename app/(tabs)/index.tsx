import FarmlandMapScreen from '@/src/screens/FarmlandMapScreen';
import React from 'react';
import { Platform, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0 }}>
      <FarmlandMapScreen />
    </SafeAreaView>
  );
}
