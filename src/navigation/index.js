import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabs from "./BottomTabs";
import ProductDetails from "../screens/ProductDetails";

const Stack = createNativeStackNavigator();

const Navigation = () => {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={BottomTabs}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name="Details"
          component={ProductDetails}
        />

      </Stack.Navigator>

    </NavigationContainer>

  )

}

export default Navigation