import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View } from "react-native";

import { useSelector } from "react-redux";

import ProductList from "../screens/ProductList";
import Cart from "../screens/Cart";
import Favourites from "../screens/Favourites";

const Tab = createBottomTabNavigator();

const BottomTabs = () => {

    const cartItems = useSelector(
        state => state.cart.cartItems
    )

    const favourites = useSelector(
        state => state.favourite.favourites
    )

    return (

        <Tab.Navigator>

            <Tab.Screen
                name="Products"
                component={ProductList}
            />


            <Tab.Screen
                name="Cart"
                component={Cart}
                options={{

                    tabBarBadge:
                        cartItems.length > 0
                            ? cartItems.length
                            : null

                }}
            />


            <Tab.Screen
                name="Favourites"
                component={Favourites}

                options={{

                    tabBarBadge:
                        favourites.length > 0
                            ? favourites.length
                            : null

                }}

            />

        </Tab.Navigator>

    )

}

export default BottomTabs