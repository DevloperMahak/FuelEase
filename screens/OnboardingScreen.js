import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PagerView from 'react-native-pager-view';
import OnboardingPage from './OnboardingPage';


const OnboardingScreen = ({navigation}) => {

  // We'll use this ref to control the PagerView
  const pagerRef = useRef(null);

  // We'll use this to keep track of the current page
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      title: "Live Queue Monitoring",
      description: "See wait times in real-time at nearby fuel stations & chargers.",
      backgroundColor: "#d8f3dc",
      animationSource: require('../assets/Green_Live_Signal.json'),
    },
    {
      title: "Smart Route Planning",
      description: "Find optimal routes with charging stops based on availability.",
      backgroundColor: "#b7e4c7",
      animationSource: require('../assets/area_map.json'),
    },
    {
      title: "Book Your Slot",
      description: "Reserve a fueling or charging slot and get notified when it's your turn.",
      backgroundColor: "#95d5b2",
      animationSource: require('../assets/Sucesso.json'),
    },
  ]

  const handleNext = () => {
    // If we are not on the last page, go to the next page
    if (currentPage < pages.length - 1) {
      pagerRef.current.setPage(currentPage + 1);
    } else {
      // If we are on the last page, navigate to the Auth screen
      navigation.replace('Auth');
    }
  };

   const handleSkip = () => {
    // Navigate directly to the Auth screen
    navigation.replace('Auth');
  };

    return(
      <View style={styles.container}>
          <PagerView style={styles.viewPager} initialPage={0}  ref={pagerRef} onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}>
         {pages.map((page, index) => (
          <View key={index} style={{ flex: 1 }}>
            <OnboardingPage
              title={page.title}
              description={page.description}
              backgroundColor={page.backgroundColor}
              animationSource={page.animationSource}
              isActive={currentPage === index}   
            />
          </View>
        ))}
    </PagerView>

         {/* Page Indicators */}
    <View style={styles.indicatorContainer}>
      {pages.map((_, index) => (
        <View
          key={index}
          style={[
            styles.indicator,
            currentPage === index && styles.activeIndicator,
          ]}
        />
      ))}
    </View>

    {/* Footer with improved positioning and design */}
     <View style={styles.footer}>
      {currentPage === pages.length - 1 ? (
        // On last page, show only "Get Started" button centered
        <View style={styles.lastPageFooter}>
          <TouchableOpacity style={styles.getStartedButton} onPress={handleNext}>
            <Text style={styles.getStartedButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // On other pages, show Skip and Next buttons
        <View style={styles.navigationFooter}>
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewPager: {
    flex: 1,
  },

  // Page Indicators
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: '#007AFF',
    width: 24,
  },

   // Footer Container
  footer: {
    backgroundColor: '#fff',
    paddingBottom: 40, // Extra padding for safe area
    paddingTop: 20,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  
  // Navigation Footer (Skip + Next)
  navigationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
  skipButtonText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  nextButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    minWidth: 100,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  
  // Last Page Footer (Get Started only)
  lastPageFooter: {
    alignItems: 'center',
  },
  
  getStartedButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  getStartedButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default OnboardingScreen;