// Load fonts and compose app-wide providers before rendering navigation.
import './global.css';
import { Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { CIVIC_TOKENS, useBrutalistFonts } from './src/fonts/loadFonts';

const queryClient = new QueryClient();

export default function App() {
  const { fontsLoaded, fontError } = useBrutalistFonts();

  if (!fontsLoaded && !fontError) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: CIVIC_TOKENS.canvas }}>
        <View style={{ width: 56, height: 56, backgroundColor: CIVIC_TOKENS.ink, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 20, color: CIVIC_TOKENS.paper, fontWeight: '700' }}>VK</Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppNavigator />
          <StatusBar style="dark" />
        </AuthProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
