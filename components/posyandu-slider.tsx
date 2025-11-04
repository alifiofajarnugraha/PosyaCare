import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, View } from 'react-native';

interface PosyanduSliderProps {
  autoSlide?: boolean;
  slideInterval?: number;
}

const { width: screenWidth } = Dimensions.get('window');
const imageWidth = screenWidth - 80;

// Data gambar kegiatan posyandu (menggunakan placeholder images)
const posyanduActivities = [
  {
    id: 1,
    title: "Penimbangan Bayi & Balita",
    description: "Pemantauan pertumbuhan rutin setiap bulan",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop&auto=format",
  },
  {
    id: 2,
    title: "Pemeriksaan Ibu Hamil",
    description: "Konsultasi kesehatan dan pemeriksaan rutin",
    image: "https://images.unsplash.com/photo-1608665432123-ba3575f4ebb7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=869",
  },
  {
    id: 3,
    title: "Imunisasi & Vaksinasi",
    description: "Program imunisasi lengkap untuk anak",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=250&fit=crop&auto=format",
  },
];

export function PosyanduSlider({ autoSlide = true, slideInterval = 3000 }: PosyanduSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!autoSlide) return;

    const interval = setInterval(() => {
      // Fade out animation
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        // Change image
        setCurrentIndex((prevIndex) => 
          prevIndex === posyanduActivities.length - 1 ? 0 : prevIndex + 1
        );
        
        // Fade in animation
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    }, slideInterval);

    return () => clearInterval(interval);
  }, [autoSlide, slideInterval, fadeAnim]);

  // Slide animation for smooth transition
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: currentIndex,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [currentIndex, slideAnim]);

  const currentActivity = posyanduActivities[currentIndex];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>
        🏥 Kegiatan Posyandu
      </Text>
      
      <View style={styles.sliderContainer}>
        <Animated.View 
          style={[
            styles.imageContainer,
            {
              opacity: fadeAnim,
              transform: [{
                translateX: slideAnim.interpolate({
                  inputRange: [0, 1, 2],
                  outputRange: [0, -10, 10],
                })
              }]
            }
          ]}
        >
          <Image
            source={{ uri: currentActivity.image }}
            style={styles.image}
            resizeMode="cover"
          />
          
          <View style={styles.overlay}>
            <View style={styles.textOverlay}>
              <Text style={styles.activityTitle}>
                {currentActivity.title}
              </Text>
              <Text style={styles.activityDescription}>
                {currentActivity.description}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Indicator dots */}
        <View style={styles.indicatorContainer}>
          {posyanduActivities.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                {
                  backgroundColor: index === currentIndex ? '#3b82f6' : '#cbd5e1',
                  transform: [{ scale: index === currentIndex ? 1.2 : 1 }]
                }
              ]}
            />
          ))}
        </View>

        {/* Activity counter */}
        <View style={styles.counterContainer}>
          <Text style={styles.counterText}>
            {currentIndex + 1} / {posyanduActivities.length}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#0f172a',
    textAlign: 'center',
  },
  sliderContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  imageContainer: {
    width: imageWidth,
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    justifyContent: 'flex-end',
  },
  textOverlay: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 14,
    color: '#E2E8F0',
    lineHeight: 18,
  },
  indicatorContainer: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  counterContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  counterText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});