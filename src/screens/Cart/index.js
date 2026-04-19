import React from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Image,
    StyleSheet
} from "react-native";

import { useSelector, useDispatch } from "react-redux";

import {
    increaseQty,
    decreaseQty,
    removeFromCart
} from "../../redux/cartSlice";

import { addFavourite } from "../../redux/favouriteSlice";

const Cart = () => {

    const dispatch = useDispatch()

    const cartItems = useSelector(
        state => state.cart.cartItems
    )


    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    const renderItem = ({ item }) => {

        return (

            <View style={styles.card}>

                <Image
                    source={{ uri: item.thumbnail }}
                    style={styles.image}
                />

                <View style={{ flex: 1 }}>

                    <Text style={styles.title}>
                        {item.title}
                    </Text>

                    <Text>
                        ₹ {item.price}
                    </Text>


                    {/* Quantity */}

                    <View style={styles.qtyContainer}>

                        <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => dispatch(decreaseQty(item.id))}
                        >

                            <Text>-</Text>

                        </TouchableOpacity>


                        <Text>
                            {item.quantity}
                        </Text>


                        <TouchableOpacity
                            style={styles.qtyBtn}
                            onPress={() => dispatch(increaseQty(item.id))}
                        >

                            <Text>+</Text>

                        </TouchableOpacity>

                    </View>


                    {/* Buttons */}

                    <View style={styles.buttonRow}>

                        <TouchableOpacity
                            onPress={() => dispatch(removeFromCart(item.id))}
                        >

                            <Text style={styles.remove}>
                                Remove
                            </Text>

                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={() => {

                                dispatch(addFavourite(item))
                                dispatch(removeFromCart(item.id))

                            }}
                        >

                            <Text style={styles.fav}>
                                Move to Favourite
                            </Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </View>

        )

    }

    return (

        <View style={styles.container}>

            <FlatList
                data={cartItems}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />

            {/* Footer */}

            <View style={styles.footer}>

                <Text>
                    Total Items : {cartItems.length}
                </Text>

                <Text>
                    Total Price : ₹ {totalPrice.toFixed(0)}
                </Text>

            </View>

        </View>

    )

}

export default Cart


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#fff"
    },

    card: {
        flexDirection: "row",
        padding: 15,
        borderBottomWidth: 1,
        borderColor: "#eee"
    },

    image: {
        width: 80,
        height: 80,
        resizeMode: "contain"
    },

    title: {
        fontWeight: "bold"
    },

    qtyContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10
    },

    qtyBtn: {
        padding: 5,
        backgroundColor: "#eee",
        marginHorizontal: 10
    },

    buttonRow: {
        flexDirection: "row",
        marginTop: 10
    },

    remove: {
        color: "red",
        marginRight: 20
    },

    fav: {
        color: "blue"
    },

    footer: {
        padding: 15,
        borderTopWidth: 1,
        borderColor: "#eee"
    }

})