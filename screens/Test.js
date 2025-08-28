import React from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import LiveQueueAnimation from '../assets/Green_Live_Signal.json';

const TestLottie = () => {
  return (
    <View style={styles.container}>
      <LottieView
        source={LiveQueueAnimation}
        autoPlay
        loop
        style={{ width: 200, height: 200 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TestLottie;
