// screens/OnboardingPage.js
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet , useWindowDimensions} from 'react-native';
import LottieView from 'lottie-react-native';

const OnboardingPage = ({ title, description, backgroundColor,animationSource, isActive }) => {
    // useWindowDimensions helps us get the screen width to size our animation
  const { width } = useWindowDimensions();

  const animationRef = useRef(null);

   // Restart when the page becomes active; pause when inactive
  useEffect(() => {
    if (!animationRef.current) return;
    if (isActive) {
      // Start from the beginning for a crisp feel when the page is shown
      animationRef.current.reset?.();
      animationRef.current.play?.();
    } else {
      animationRef.current.pause?.();
    }
  }, [isActive]);

  return (
    <View style={[styles.container, { backgroundColor }]}>
        <LottieView
        ref={animationRef}
        source={animationSource}
        autoPlay
        loop
         // This fixes "first frame only" on some Androids inside PagerView
        renderMode='SOFTWARE'
        enableMergePathsAndroidForKitKatAndAbove
        style={{ width: width * 0.8, height: width * 0.8 }}
      />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  description: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
});

export default OnboardingPage;