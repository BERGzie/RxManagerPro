import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Sales from "../screens/Sales/Sales";

const Stack = createNativeStackNavigator();

const SalesNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Sales" component={Sales} />
   
    </Stack.Navigator>
  );
};

export default SalesNavigator;
