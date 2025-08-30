// App.tsx
import * as React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Dashboard from './screens/Dashboard/Dashboard';
import SalesNavigator from './navigation/SalesNavigator';
import Inventory from './screens/Inventory/Inventory';
import MenuNavigator from './navigation/MenuNavigator';

const Tab = createBottomTabNavigator();

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="#FFFFFF"
        translucent={false}
      />
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Sales"
          screenOptions={{ headerShown: false }}
        >
          <Tab.Screen name="Dashboard" component={Dashboard} />
          <Tab.Screen name="Sales" component={SalesNavigator} />
          <Tab.Screen name="Inventory" component={Inventory} />
          <Tab.Screen
            name="MenuStack"
            component={MenuNavigator}
            options={{ title: 'Menu' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
