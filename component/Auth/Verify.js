import React, { useState } from 'react';

import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

const Verify = () => {
  const navigation = useNavigation();
  const [code, setCode] = useState('');

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/bg1.png')}
        style={styles.bgimage}
        resizeMode="cover"
      >
        <View style={styles.textcont}>
          <Text style={styles.head}>Verify Your Email</Text>

          <Text style={styles.desc}>
            We have sent a verification code to your email.
            Please enter the code to verify your account.
          </Text>
        </View>
      </ImageBackground>

      <View style={styles.inputcont}>
        <Text style={styles.extratext}>VERIFICATION CODE</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter 6-digit code"
          placeholderTextColor="#A5ACB8"
          keyboardType="number-pad"
          maxLength={6}
          value={code}
          onChangeText={setCode}
        />
      </View>

      <View style={styles.btnconnt}>
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.8}
          onPress={() => {
            if (code.trim().length !== 6) {
              return;
            }

            // Connect email verification API here.
          }}
        >
          <Text style={styles.btntext}>Verify Account</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.resendcont}
        onPress={() => {
          // Connect resend verification API here.
        }}
      >
        <Text style={styles.resendtext}>
          Didn't receive the code?{' '}
          <Text style={styles.resendlink}>Resend Code</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Verify;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  bgimage: {
    width: '100%',
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textcont: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  head: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  desc: {
    color: '#D5D5DD',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },

  inputcont: {
    paddingHorizontal: 24,
    paddingTop: 25,
    marginTop: -15,
  },

  extratext: {
    marginVertical: 10,
    fontSize: 12,
    fontWeight: '500',
    color: '#292929',
  },

  input: {
    paddingHorizontal: 18,
    paddingVertical: 17,
    backgroundColor: '#F0F5FA',
    borderRadius: 10,
    color: '#222222',
    fontSize: 16,
    letterSpacing: 5,
    textAlign: 'center',
  },

  btnconnt: {
    paddingHorizontal: 24,
    marginTop: 30,
  },

  btn: {
    backgroundColor: '#F47721',
    paddingVertical: 18,
    borderRadius: 11,
  },

  btntext: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 14,
  },

  resendcont: {
    marginTop: 25,
    alignItems: 'center',
  },

  resendtext: {
    fontSize: 14,
    color: '#777777',
  },

  resendlink: {
    color: '#F47721',
    fontWeight: '700',
  },
});