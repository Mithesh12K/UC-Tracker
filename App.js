// App.js
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/firebaseConfig';
import { FirebaseProvider } from './firebase/FirebaseContext';

import HomeScreen from './screens/HomeScreen';
import LogScreen from './screens/LogScreen';
import JournalScreen from './screens/JournalScreen';
import GraphScreen from './screens/GraphScreen';
import SignInScreen from './screens/SignInScreen';
import SignUpScreen from './screens/SignUpScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('🔥 Firebase Auth State Changed:', user);
      setUser(user);
    });
    return unsubscribe;
  }, []);

  return (
    <FirebaseProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: true,
            headerBackTitleVisible: true,
            headerTintColor: '#000',
            headerTitleAlign: 'center',
          }}
        >
          {user ? (
            <>
              <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
              <Stack.Screen name="Log" component={LogScreen} options={{ title: 'Log Pain' }} />
              <Stack.Screen name="Journal" component={JournalScreen} options={{ title: 'Journal' }} />
              <Stack.Screen name="Graph" component={GraphScreen} options={{ title: 'Graphs' }} />
            </>
          ) : (
            <>
              <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: 'Sign In' }} />
              <Stack.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Sign Up' }} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </FirebaseProvider>
  );
}
