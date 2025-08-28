import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text,  View } from 'react-native';
import { useEffect } from 'react';
import Animated ,{ useSharedValue , useAnimatedStyle , withTiming, withDelay } from 'react-native-reanimated';
import Logo from '../assets/logo.png'; 

const SplashScreen = ({navigation}) => {

     // Shared value for the logo animation
  const logoOpacity = useSharedValue(0);

    // Shared value for the text animation
  const textOpacity = useSharedValue(0);

  // Animated style for the logo
  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: logoOpacity.value,
      transform: [{ scale: 0.5 + logoOpacity.value / 2 }], // Scales from 0.5 to 1
    };
  });

   // Animated style for the text
  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: textOpacity.value,
      transform: [{ translateY: 20 * (1 - textOpacity.value) }], // Moves text up as it fades in
    };
  });

   // Start the animations when the component loads
  useEffect(() => {
    // Animate the logo first
    logoOpacity.value = withTiming(1, { duration: 1500 });
    
    // Animate the text after a slight delay
    // This creates the sequential effect (logo then text)
    textOpacity.value = withDelay(1000, withTiming(1, { duration: 1000 }));

  // The navigation call
    const timer = setTimeout(() => {
      navigation.replace('Onboarding'); 
    }, 3000); 

    return () => clearTimeout(timer); // Clean up the timer
  }, [navigation]
);

  

  return (
    <View style={styles.container}>
     <Animated.Image
        source={Logo}
        style={[styles.logo, logoAnimatedStyle]}
      />
       <Animated.Text style={textAnimatedStyle}>
        <Text style={styles.fuelText}>Fuel</Text>
        <Text style={styles.easeText}>Ease</Text>
      </Animated.Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fef4e3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderBottomColor : "green",
    borderBottomWidth : 2,
    alignSelf: 'stretch',
    margin : 16,
    padding : 8,
    fontSize: 20
  },
   logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain', // This ensures the whole image fits without getting cut off
  },
   fuelText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ff6f16',
    marginTop: 20,
  },
  easeText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#03565e',
    marginTop: 20,
  },
});
