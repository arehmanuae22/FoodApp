import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

// import Dashboard from '../Dashborad/Dashboard';
// import Profile from '../Profile/Profile';
// import Order from '../Order/Order';
// import Search from '../Search/Search';
// import Favorite from '../Favorite/Favorite';
import Dashboard from '../Dashborad/Dashboard';
import Profile from '../Dashborad/Profile';
import Orders from '../Dashborad/Orders';
import Search from '../Dashborad/Search';
import Favorite from '../Dashborad/Favorite';
const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#999999',

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Dashboard':
              iconName = 'home';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            case 'Orders':
              iconName = 'shopping-bag';
              break;
            case 'Search':
              iconName = 'search';
              break;
            case 'Favorite':
              iconName = 'favorite';
              break;
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Search" component={Search} />

      <Tab.Screen name="Orders" component={Orders} />
      <Tab.Screen name="Favorite" component={Favorite} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default BottomTab;
