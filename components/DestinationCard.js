import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';

const DestinationCard = ({ destination, onDelete, onToggleVisited, onEdit }) => {
    const openGoogleMapsPreview = () => {
        let url;
        if (destination.latitude && destination.longitude) {
          url = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${destination.latitude},${destination.longitude}`;
        } else {
          const query = encodeURIComponent(`${destination.name}, ${destination.location}`);
          url = `https://www.google.com/maps/search/?api=1&query=${query}`;
        }
        
        Linking.openURL(url).catch(err => {
          Alert.alert('Error', 'Could not open Google Maps');
          console.error('Failed to open URL:', err);
        });
      };
  return (
    <TouchableOpacity onPress={openGoogleMapsPreview} activeOpacity={0.8}>
      <View style={[styles.card, destination.visited && styles.visitedCard]}>
        {destination.image && (
          <Image
            source={{ uri: destination.image }}
            style={styles.image}
          />
        )}
        
        <View style={styles.textContainer}>
          <Text style={styles.name}>{destination.name}</Text>
          <Text style={styles.location}>{destination.location}</Text>
          {destination.notes && (
            <Text style={styles.notes}>{destination.notes}</Text>
          )}
        </View>
        
        <View style={styles.actions}>
          <TouchableOpacity onPress={(e) => {
            e.stopPropagation();
            onEdit(destination);
          }}>
            <MaterialIcons name="edit" size={24} color="#4a90e2" />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={(e) => {
            e.stopPropagation();
            onToggleVisited(destination.id);
          }}>
            <MaterialIcons 
              name={destination.visited ? 'check-box' : 'check-box-outline-blank'} 
              size={24} 
              color={destination.visited ? '#4a90e2' : '#555'} 
            />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={(e) => {
            e.stopPropagation();
            Alert.alert(
              'Remove Destination',
              'Are you sure you want to remove this destination?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Remove', onPress: () => onDelete(destination.id) }
              ]
            );
          }}>
            <MaterialIcons name="delete" size={24} color="#ff3b30" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  visitedCard: {
    opacity: 0.7,
    borderLeftWidth: 4,
    borderLeftColor: '#4a90e2',
  },
  image: {
    width: '100%',
    height: 150,
  },
  textContainer: {
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  notes: {
    fontSize: 14,
    color: '#444',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
});

export default DestinationCard;