import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getAuth, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  collection, 
  query, 
  addDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot 
} from 'firebase/firestore';
import { db, auth } from '../firebase/config'; // Make sure this path is correct

const TravelContext = createContext();

export const TravelProvider = ({ children }) => {
  const [destinations, setDestinations] = useState([]);
  const [currentEditItem, setCurrentEditItem] = useState(null);
  const [user, setUser] = useState(null);

  // Authentication and data loading
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        const q = query(collection(db, `users/${user.uid}/destinations`));
        
        const unsubscribeFirestore = onSnapshot(q, (querySnapshot) => {
          // Add a check to prevent unnecessary updates
          const newItems = [];
          querySnapshot.forEach((doc) => {
            newItems.push({ id: doc.id, ...doc.data() });
          });
          
          // Only update if the data actually changed
          setDestinations(prev => {
            if (JSON.stringify(prev) !== JSON.stringify(newItems)) {
              return newItems;
            }
            return prev;
          });
        });
        
        return unsubscribeFirestore;
      } else {
        setDestinations([]);
      }
    });
    
    return unsubscribeAuth;
  }, []);
  const addDestination = async (newDestination) => {
    console.log("Adding destination:", newDestination);
    if (!user) return;
    
    try {
      const docRef = await addDoc(
        collection(db, `users/${user.uid}/destinations`),
        newDestination
      );
      
      // Update local state with the new document ID from Firestore
      //setDestinations(prev => [...prev, { ...newDestination, id: docRef.id }]); // Was causing duplicates
      
      return docRef.id;
    } catch (error) {
      console.error("Error adding destination:", error);
      Alert.alert("Error", "Failed to add destination");
      throw error;
    }
  };
  

  const editDestination = async (updatedDestination) => {
    if (!user) return;
    
    try {
      await updateDoc(
        doc(db, `users/${user.uid}/destinations`, updatedDestination.id),
        updatedDestination
      );
      setCurrentEditItem(null);
    } catch (error) {
      console.error("Error updating document: ", error);
      throw error;
    }
  };

  const deleteDestination = async (id) => {
    if (!user) return;
    
    try {
      await deleteDoc(
        doc(db, `users/${user.uid}/destinations`, id)
      );
    } catch (error) {
      console.error("Error deleting document: ", error);
      throw error;
    }
  };

  const toggleDestination = async (id) => {
    if (!user) return;
    
    const destination = destinations.find(item => item.id === id);
    if (!destination) return;
    
    try {
      await updateDoc(
        doc(db, `users/${user.uid}/destinations`, id),
        { visited: !destination.visited }
      );
    } catch (error) {
      console.error("Error toggling visited status: ", error);
      throw error;
    }
  };

  return (
    <TravelContext.Provider value={{
      user,
      destinations,
      currentEditItem,
      setCurrentEditItem,
      addDestination,
      editDestination,
      deleteDestination,
      toggleDestination
    }}>
      {children}
    </TravelContext.Provider>
  );
};

export const useTravelContext = () => {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravelContext must be used within a TravelProvider');
  }
  return context;
};