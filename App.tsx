import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './component/Splash/Home';
import Screen1 from './component/Splash/Screen1';
import Screen2 from './component/Splash/Screen2';
import Screen3 from './component/Splash/Screen3';
import Screen4 from './component/Splash/Screen4';

import Login from './component/Auth/Login';
import Signup from './component/Auth/Signup';
import ForgotPassword from './component/Auth/ForgotPassword';
import Verify from './component/Auth/Verify';
import Cart from './component/Dashborad/Cart'
import BottomTab from './component/Navigation/BottomTab';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Screen1" component={Screen1} />
        <Stack.Screen name="Screen2" component={Screen2} />
        <Stack.Screen name="Screen3" component={Screen3} />
        <Stack.Screen name="Screen4" component={Screen4} />

        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen
          name="ForgotPassword"
          component={ForgotPassword}
        />
        <Stack.Screen name="Verify" component={Verify} />
        <Stack.Screen name="Cart" component={Cart} />

        <Stack.Screen
          name="Dashboard"
          component={BottomTab}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;