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

const ForgotPassword = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/bg1.png')}
        style={styles.bgimage}
        resizeMode="cover"
      >
        <View style={styles.textcont}>
          <Text style={styles.head}>Forgot Password?</Text>
          <Text style={styles.desc}>
            Don't worry! Enter your email to reset your password.
          </Text>
        </View>
      </ImageBackground>

      <View style={styles.inputcont}>
        <Text style={styles.extratext}>EMAIL ADDRESS</Text>

        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          placeholderTextColor="#A5ACB8"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.btnconnt}>
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.8}
          onPress={() => {
            if (!email.trim()) {
              return;
            }

            // Add your password reset API here.
          }}
        >
          <Text style={styles.btntext}>Send Reset Link</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
        style={styles.logincont}
      >
        <Text style={styles.logintext}>
          Remember your password?{' '}
          <Text style={styles.loginlink}>Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForgotPassword;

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
    fontSize: 14,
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

  logincont: {
    marginTop: 25,
    alignItems: 'center',
  },

  logintext: {
    fontSize: 14,
    color: '#777777',
  },

  loginlink: {
    color: '#F47721',
    fontWeight: '700',
  },
});