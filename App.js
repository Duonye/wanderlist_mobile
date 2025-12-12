import React from 'react';
import 'react-native-gesture-handler';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import BucketListScreen from './screens/BucketListScreen';
import DestinationForm from './components/DestinationForm';
import ShareOptionsScreen from './screens/ShareOptionsScreen';
import AuthScreen from './screens/AuthScreen';
import { TravelProvider } from './context/TravelContext';

const Stack = createStackNavigator();

export default function App() {
  return (
    <TravelProvider>
    <NavigationContainer>
      <Stack.Navigator>
      <Stack.Screen 
    name="Auth" 
    component={AuthScreen}
    options={{ headerShown: false }}
  />
        <Stack.Screen 
          name="WanderList" 
          component={BucketListScreen}
          options={{ title: 'My Travel Bucket List ✈️' }}
        />
        <Stack.Screen 
            name="AddDestination" 
            component={DestinationForm}
            options={({ route }) => ({ 
              title: route.params?.isEdit ? 'Edit Destination' : 'Add New Destination' 
            })}
          />
        <Stack.Screen 
          name="ShareOptions" 
          component={ShareOptionsScreen}
          options={{ title: 'Share Your List' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </TravelProvider>
  );
}