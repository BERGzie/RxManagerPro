// AppNavigator.jsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Menu from '../screens/Menu/Menu';
import WhatsNew from '../screens/Menu/WhatsNew';
import AdjustmentTable from '../screens/Menu/StockAdjustments';


const Stack = createNativeStackNavigator();

export default function MenuNavigator() {
  return (
    <Stack.Navigator initialRouteName="Menu" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Menu" component={Menu} />
      <Stack.Screen name="WhatsNew" component={WhatsNew} />
      <Stack.Screen name="Adjustment" component={AdjustmentTable} />
 
    </Stack.Navigator>
  );
}
