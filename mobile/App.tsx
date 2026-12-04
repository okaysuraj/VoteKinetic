// Native system typography renders immediately, without a font-loading gate.
import './global.css';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { InterfacePreferencesProvider } from './src/context/InterfacePreferences';

const queryClient = new QueryClient();

export default function App() {
  return (
    <SafeAreaProvider>
      <InterfacePreferencesProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AppNavigator />
            <StatusBar style="dark" />
          </AuthProvider>
        </QueryClientProvider>
      </InterfacePreferencesProvider>
    </SafeAreaProvider>
  );
}
