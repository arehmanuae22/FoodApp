import React, { useEffect, useRef } from 'react';

import { View, Text, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Home = () => {
  const navigation = useNavigation();

  useEffect(()=>{
    const timer = setTimeout(()=>{
        navigation.navigate('Dashboard')
    },5000);
    
    return ()=>clearTimeout(timer)

  },[])
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const domeAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),

      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),

      Animated.spring(domeAnim, {
        toValue: 0,
        friction: 5,
        tension: 70,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <Text style={styles.letter}>F</Text>

        <View style={styles.orangePart}>
          <Animated.View
            style={[
              styles.domeContainer,
              {
                transform: [{ translateY: domeAnim }],
              },
            ]}
          >
            <View style={styles.knob} />
            <View style={styles.dome} />
          </Animated.View>

          <Text style={styles.orangeText}>oo</Text>
        </View>

        <Text style={styles.letter}>d</Text>
      </Animated.View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  letter: {
    fontSize: 52,
    fontWeight: '900',
    color: '#171B2D',
  },

  orangePart: {
    position: 'relative',
    marginHorizontal: 1,
    alignItems: 'center',
  },

  orangeText: {
    fontSize: 52,
    fontWeight: '900',
    color: '#F47721',
    letterSpacing: -4,
  },

  domeContainer: {
    position: 'absolute',
    top: -34,
    alignItems: 'center',
    zIndex: 2,
  },

  knob: {
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: '#F47721',
    marginBottom: 2,
  },

  dome: {
    width: 55,
    height: 30,
    backgroundColor: '#F47721',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
});
