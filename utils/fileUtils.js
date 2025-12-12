import * as FileSystem from 'expo-file-system';

export const exportList = async (destinations) => {
  const content = JSON.stringify(destinations);
  const path = `${FileSystem.documentDirectory}travel-list-${Date.now()}.json`;
  
  await FileSystem.writeAsStringAsync(path, content);
  return path;
};