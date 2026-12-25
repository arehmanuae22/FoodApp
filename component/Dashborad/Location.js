import {
  StyleSheet,
  Text,
  View,
  PermissionsAndroid,
  Platform,
  Alert,
} from "react-native";
import React from "react";
import GeoLocation from ;'react-native-geolocation-service'
const Location = () => {

    const requestLocationPermission =async()=>{
        if(Platform.OS === 'ios'){
            return true;
        }
    }
  return (
    <View>
      <Text>Location</Text>
    </View>
  );
};

export default Location;

const styles = StyleSheet.create({});
