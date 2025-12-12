// destinationStorage.js (adapted from contactStorage.js)
import AsyncStorage from '@react-native-async-storage/async-storage';

const DESTINATIONS_KEY = 'travelDestinations';

export const getDestinations = async () => {
    try {
      const json = await AsyncStorage.getItem(DESTINATIONS_KEY);
      return json ? JSON.parse(json) : [];
    } catch (e) {
      console.error('Failed to load destinations', e);
      return [];
    }
  };
  
export const saveDestinations = async (destinations) => {
  try {
    await AsyncStorage.setItem(DESTINATIONS_KEY, JSON.stringify(destinations));
  } catch (e) {
    console.error('Failed to save destinations', e);
  }
};

export const loadDestinations = async () => {
  try {
    const json = await AsyncStorage.getItem(DESTINATIONS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Failed to load destinations', e);
    return [];
  }
};