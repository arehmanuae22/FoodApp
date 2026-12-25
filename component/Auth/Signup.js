import React, { useState } from 'react';

import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

const Signup = () => {
  const navigation = useNavigation();

  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.bgimage}
        source={require('../../assets/images/bg1.png')}
        resizeMode="cover"
      >
        <View style={styles.textcont}>
          <Text style={styles.head}>Sign up</Text>
          <Text style={styles.desc}>Please create your account</Text>
        </View>
      </ImageBackground>

      <View style={styles.inputcont}>
        <Text style={styles.extratext}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="John Doe"
          value={username}
          onChangeText={setUserName}
        />

        <Text style={styles.extratext}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.extratext}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.extratext}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Confirm password"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      </View>

      <View style={styles.btnconnt}>
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.8}
          onPress={() => {
            if (
              !username.trim() ||
              !email.trim() ||
              !password.trim() ||
              !confirmPassword.trim()
            ) {
              return;
            }

            if (password !== confirmPassword) {
              return;
            }

            navigation.navigate('Dashboard');
          }}
        >
          <Text style={styles.btntext}>Signup</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.logincont}>
        <Text style={styles.logintext}>
          Already have an account?{' '}
          <Text
            style={styles.loginlink}
            onPress={() => navigation.navigate('Login')}
          >
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default Signup;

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
  },

  head: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  desc: {
    color: '#D5D5DD',
    fontSize: 16,
    marginTop: 8,
  },

  inputcont: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 20,
    marginTop: -15,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },

  extratext: {
    marginVertical: 10,
    fontSize: 12,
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
    marginTop: 25,
  },

  btn: {
    backgroundColor: '#F47721',
    paddingVertical: 19,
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
