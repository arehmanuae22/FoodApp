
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

import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Login = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <View style={styles.container}>

      {/* Header Background */}
      <ImageBackground
        style={styles.bgimage}
        source={require('../../assets/images/bg1.png')}
        resizeMode="cover"
      >
        <View style={styles.textcont}>
          <Text style={styles.head}>Log In</Text>

          <Text style={styles.desc}>
            Please sign in to your existing account
          </Text>
        </View>
      </ImageBackground>

      {/* Input Section */}
      <View style={styles.inputcont}>

        {/* Email */}
        <Text style={styles.extratext}>EMAIL</Text>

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

        {/* Password */}
        <Text style={styles.extratext}>PASSWORD</Text>

        <View style={styles.passwordcont}>

          <TextInput
            style={styles.passwordinput}
            placeholder="Enter your password"
            placeholderTextColor="#A5ACB8"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeicon}
          >
            <Icon
              name={showPassword ? 'visibility' : 'visibility-off'}
              size={22}
              color="#A5ACB8"
            />
          </TouchableOpacity>

        </View>

        {/* Remember Me and Forgot Password */}
        <View style={styles.remembercont}>

          <TouchableOpacity
            style={styles.remember}
            onPress={() => setRememberMe(!rememberMe)}
            activeOpacity={0.7}
          >
            <View style={[
              styles.checkbox,
              rememberMe && styles.checkboxActive
            ]}>
              {rememberMe && (
                <Icon name="check" size={16} color="#FFFFFF" />
              )}
            </View>

            <Text style={styles.remembertext}>
              Remember me
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgotpass}>
              Forgot Password
            </Text>
          </TouchableOpacity>

        </View>

      </View>

      {/* Login Button */}
      <View style={styles.btnconnt}>

        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.8}
          onPress={() => {
            if (!email.trim() || !password.trim()) {
              return;
            }

            navigation.navigate('Dashboard');
          }}
        >
          <Text style={styles.btntext}>LOG IN</Text>
        </TouchableOpacity>

        {/* Signup */}
        <Text style={styles.signup}>
          Don't have an account?{' '}
          <Text
            onPress={() => navigation.navigate('Signup')}
            style={styles.signup_1}
          >
            SIGN UP
          </Text>
        </Text>

        {/* OR Divider */}
        <Text style={styles.ortext}>Or</Text>

        {/* Social Login Icons */}
        <View style={styles.socialcont}>

          {/* Facebook */}
          <TouchableOpacity
            style={[styles.socialbtn, styles.facebook]}
            onPress={() => console.log('Facebook Login')}
            activeOpacity={0.8}
          >
            <FontAwesome
              name="facebook"
              size={23}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          {/* Twitter */}
          <TouchableOpacity
            style={[styles.socialbtn, styles.twitter]}
            onPress={() => console.log('Twitter Login')}
            activeOpacity={0.8}
          >
            <FontAwesome
              name="twitter"
              size={23}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          {/* Apple */}
          <TouchableOpacity
            style={[styles.socialbtn, styles.apple]}
            onPress={() => console.log('Apple Login')}
            activeOpacity={0.8}
          >
            <FontAwesome
              name="apple"
              size={25}
              color="#FFFFFF"
            />
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
};

export default Login;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // Header
  bgimage: {
    width: '100%',
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textcont: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  head: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  desc: {
    color: '#D5D5DD',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },

  // Inputs
  inputcont: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 24,
    paddingTop: 20,
    marginTop: -15,
  },

  extratext: {
    marginVertical: 10,
    fontWeight: '500',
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

  passwordcont: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F5FA',
    borderRadius: 10,
  },

  passwordinput: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 17,
    color: '#222222',
    fontSize: 14,
  },

  eyeicon: {
    paddingHorizontal: 15,
  },

  // Remember Me
  remembercont: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
  },

  remember: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#D5D9DD',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  checkboxActive: {
    backgroundColor: '#F47721',
    borderColor: '#F47721',
  },

  remembertext: {
    fontSize: 13,
    color: '#888888',
  },

  forgotpass: {
    color: '#F47721',
    fontSize: 14,
    fontWeight: '500',
  },

  // Login Button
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

  // Signup
  signup: {
    marginTop: 35,
    color: '#777777',
    textAlign: 'center',
    fontSize: 15,
  },

  signup_1: {
    color: '#F47721',
    fontWeight: '700',
  },

  // OR
  ortext: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 15,
    marginTop: 28,
    marginBottom: 15,
  },

  // Social Icons
  socialcont: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 25,
  },

  socialbtn: {
    width: 62,
    height: 62,
    borderRadius: 31,
    justifyContent: 'center',
    alignItems: 'center',
  },

  facebook: {
    backgroundColor: '#385C9A',
  },

  twitter: {
    backgroundColor: '#1DA1DB',
  },

  apple: {
    backgroundColor: '#191B2B',
  },

});

