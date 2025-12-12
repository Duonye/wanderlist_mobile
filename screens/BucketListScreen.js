import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import DestinationCard from '../components/DestinationCard';
import { useTravelContext } from '../context/TravelContext';

const BucketListScreen = () => {
  const { destinations, deleteDestination, toggleDestination, setCurrentEditItem } = useTravelContext();
  const navigation = useNavigation();

  const handleEdit = (item) => {
    setCurrentEditItem(item);
    navigation.navigate('AddDestination');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={destinations}
        renderItem={({ item }) => (
          <DestinationCard 
            destination={item} 
            onDelete={deleteDestination}
            onToggleVisited={toggleDestination}
            onEdit={handleEdit}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Your bucket list is empty. Add some destinations!</Text>
        }
        contentContainerStyle={styles.listContent}
      />
      
      <View style={styles.buttonGroup}>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('AddDestination')}
        >
          <Text style={styles.addButtonText}>+ Add Destination</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.shareButton}
          onPress={() => navigation.navigate('ShareOptions', { destinations })}
        >
          <Text style={styles.shareButtonText}>Share List</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Add this styles object at the bottom of the file
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5fafc',
    },
    listContent: {
      padding: 16,
      paddingBottom: 80,
    },
    emptyText: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 16,
      color: '#666',
    },
    buttonGroup: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      padding: 16,
      backgroundColor: '#fff',
      borderTopWidth: 1,
      borderTopColor: '#eee',
    },
    addButton: {
      flex: 1,
      backgroundColor: '#4a90e2',
      padding: 15,
      borderRadius: 8,
      marginRight: 8,
      alignItems: 'center',
    },
    shareButton: {
      flex: 1,
      backgroundColor: '#34c759',
      padding: 15,
      borderRadius: 8,
      marginLeft: 8,
      alignItems: 'center',
    },
    addButtonText: {
      color: 'white',
      fontWeight: 'bold',
    },
    shareButtonText: {
      color: 'white',
      fontWeight: 'bold',
    },
  });

export default BucketListScreen;