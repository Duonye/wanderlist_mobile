import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import * as MailComposer from 'expo-mail-composer';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const ShareOptionsScreen = ({ route }) => {
  const { destinations } = route.params;

  const shareViaEmail = async () => {
    const emailBody = destinations.map(d => `
      ${d.name} (${d.location})
      ${d.notes || ''}
      ${d.visited ? '✓ Visited' : '○ Not visited yet'}
    `).join('\n\n');

    try {
      await MailComposer.composeAsync({
        subject: 'My Travel Bucket List',
        body: emailBody,
      });
    } catch (error) {
      Alert.alert('Error', 'Could not send email');
    }
  };

  const exportToFile = async () => {
    try {
      const content = JSON.stringify(destinations, null, 2);
      const fileUri = `${FileSystem.documentDirectory}wanderlist-${Date.now()}.json`;
      
      await FileSystem.writeAsStringAsync(fileUri, content);
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri);
      } else {
        Alert.alert('Success', `File saved to: ${fileUri}`);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to export file');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.optionButton} onPress={shareViaEmail}>
        <Text style={styles.optionText}>Share via Email</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.optionButton} onPress={exportToFile}>
        <Text style={styles.optionText}>Export to JSON File</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  optionButton: {
    backgroundColor: '#4a90e2',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  optionText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ShareOptionsScreen;