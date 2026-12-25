import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Screen1 = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>

      {/* Image */}
      <View style={styles.imgcont}>
        <Image
          source={require('../../assets/images/screen1.png')}
          style={styles.img}
          resizeMode="contain"
        />
      </View>

      {/* Text */}
      <View style={styles.textcont}>
        <Text style={styles.heading}>
          All Your Favorite Meal Here
        </Text>

        <Text style={styles.description}>
          Get all your loved foods in one place. You just place the order, we do
          the rest.
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.btncont}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Screen2')}
        >
          <Text style={styles.btntext}>Next</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipbtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.skipbtntext}>Skip</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

export default Screen1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },

  imgcont: {
    flex: 1,
    width: '100%',
  },

  img: {
    width: '100%',
    height: '100%',
  },

  textcont: {
    alignItems: 'center',
    paddingHorizontal: 10,
    marginVertical: 24,
  },

  heading: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 24,
  },

  btncont: {
    width: '100%',
    marginBottom: 10,
  },

  btn: {
    backgroundColor: '#F47721',
    paddingVertical: 15,
    borderRadius: 12,
  },

  btntext: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },

  skipbtn: {
    paddingVertical: 12,
  },

  skipbtntext: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: '#555555',
  },
});