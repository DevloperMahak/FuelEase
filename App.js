import 'react-native-reanimated'; // must be first
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';

// Import your custom screens from the 'screens' folder
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TestLottie from './screens/Test';

const Stack = createNativeStackNavigator();

// Main App component
export default function App() {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown : false}}>
          <Stack.Screen name = "Splash" component={SplashScreen}/>
          <Stack.Screen name="Test" component={TestLottie} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    )
}


