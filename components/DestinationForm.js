import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Button, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  Image,
  Alert 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTravelContext } from '../context/TravelContext';

const DestinationForm = ({ navigation }) => {
    const { addDestination, editDestination, currentEditItem, setCurrentEditItem } = useTravelContext();
    const [name, setName] = useState(currentEditItem?.name || '');
    const [location, setLocation] = useState(currentEditItem?.location || '');
    const [notes, setNotes] = useState(currentEditItem?.notes || '');
    const [image, setImage] = useState(currentEditItem?.image || null);

  const pickImage = async () => {
    try {
      // Request permissions first
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'We need camera roll permissions to select images');
        return;
      }

      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
      console.error('Image picker error:', error);
    }
  };

  const handleSubmit = () => {
    const destinationData = {
      id: currentEditItem?.id || Date.now().toString(),
      name,
      location,
      notes,
      image,
      visited: currentEditItem?.visited || false
    };

    if (currentEditItem) {
      editDestination(destinationData);
    } else {
      addDestination(destinationData);
    }
    navigation.goBack();
  };

  // Reset edit mode when component unmounts
  React.useEffect(() => {
    return () => setCurrentEditItem(null);
  }, []);
  
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Destination Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Location (City, Country)"
        value={location}
        onChangeText={setLocation}
      />
      <TextInput
        style={[styles.input, styles.notesInput]}
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        multiline
      />
      
      <TouchableOpacity 
        style={styles.imageButton} 
        onPress={pickImage}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>
          {image ? 'Change Image' : 'Add Image'}
        </Text>
      </TouchableOpacity>
      
      {image && (
        <Image 
          source={{ uri: image }} 
          style={styles.previewImage} 
        />
      )}

      <Button 
        title="Add to Bucket List" 
        onPress={handleSubmit} 
        disabled={!name || !location}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  imageButton: {
    backgroundColor: '#4a90e2',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  previewImage: {
    width: '100%',
    height: 200,
    marginBottom: 20,
    borderRadius: 8,
  },
});

export default DestinationForm;