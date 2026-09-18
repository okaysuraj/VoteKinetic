import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { tallyApi } from '../../api/client';

export const ResultExportScreen = ({ route, navigation }: any) => {
  const { electionId } = route.params || {};
  const { user } = useAuth();
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'JSON'>('PDF');
  const [generating, setGenerating] = useState(false);

  const handleExport = async () => {
    if (!electionId || !user) {
      Alert.alert('Error', 'Missing election or user context.');
      return;
    }
    setGenerating(true);
    try {
      const res = await tallyApi.exportResults(user, electionId);
      Alert.alert('Export Complete', res.message || `Your ${format} report has been securely generated and saved.`);
    } catch (error: any) {
      Alert.alert('Export Failed', error.message || 'An error occurred during export.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-outline-variant bg-surface">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2" disabled={generating}>
          <Ionicons name="arrow-back" size={24} color={generating ? "#44474e" : "#aec6ff"} />
        </TouchableOpacity>
        <Text className="font-bold text-xl text-primary flex-1 text-center mr-8">Export Report</Text>
      </View>

      <ScrollView className="flex-1 px-4 py-6">
        <View className="items-center mb-6 mt-4">
          <View className="w-20 h-20 rounded-full bg-primary-container items-center justify-center mb-4 border-4 border-surface shadow-sm">
            <Ionicons name="document-text" size={36} color="#001b44" />
          </View>
          <Text className="text-2xl font-bold text-on-surface mb-2">Generate Official Tally</Text>
          <Text className="text-on-surface-variant text-center leading-relaxed px-4">
            Create a cryptographically signed report of the final election results for compliance and auditing.
          </Text>
        </View>

        <Text className="text-on-surface-variant font-bold uppercase tracking-wider text-xs mb-3">Select Format</Text>
        <View className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden mb-8">
          <TouchableOpacity 
            className={`flex-row justify-between items-center p-4 border-b border-outline-variant ${format === 'PDF' ? 'bg-surface-container-high' : ''}`}
            onPress={() => setFormat('PDF')}
          >
            <View className="flex-row items-center">
              <Ionicons name="document" size={24} color={format === 'PDF' ? "#aec6ff" : "#8e918f"} className="mr-3" />
              <Text className="font-bold text-on-surface">PDF Document</Text>
            </View>
            <Ionicons name={format === 'PDF' ? "radio-button-on" : "radio-button-off"} size={24} color={format === 'PDF' ? "#aec6ff" : "#8e918f"} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            className={`flex-row justify-between items-center p-4 border-b border-outline-variant ${format === 'CSV' ? 'bg-surface-container-high' : ''}`}
            onPress={() => setFormat('CSV')}
          >
            <View className="flex-row items-center">
              <Ionicons name="grid" size={24} color={format === 'CSV' ? "#aec6ff" : "#8e918f"} className="mr-3" />
              <Text className="font-bold text-on-surface">CSV Data</Text>
            </View>
            <Ionicons name={format === 'CSV' ? "radio-button-on" : "radio-button-off"} size={24} color={format === 'CSV' ? "#aec6ff" : "#8e918f"} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            className={`flex-row justify-between items-center p-4 ${format === 'JSON' ? 'bg-surface-container-high' : ''}`}
            onPress={() => setFormat('JSON')}
          >
            <View className="flex-row items-center">
              <Ionicons name="code-slash" size={24} color={format === 'JSON' ? "#aec6ff" : "#8e918f"} className="mr-3" />
              <Text className="font-bold text-on-surface">Raw JSON Ledger</Text>
            </View>
            <Ionicons name={format === 'JSON' ? "radio-button-on" : "radio-button-off"} size={24} color={format === 'JSON' ? "#aec6ff" : "#8e918f"} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          className="bg-primary h-14 rounded-xl flex-row items-center justify-center shadow-sm mb-12"
          onPress={handleExport}
          disabled={generating}
        >
          {generating ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <>
              <Ionicons name="download" size={20} color="#ffffff" className="mr-2" />
              <Text className="font-bold text-white text-lg">Generate & Download</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};