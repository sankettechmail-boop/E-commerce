import React, { useEffect, useRef } from "react";

import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    TextInput,
    StyleSheet
} from "react-native";

import { useSelector, useDispatch } from "react-redux";

import {
    removeFavourite,
    searchFavourite,
    sortFavourite
} from "../../redux/favouriteSlice";

import { addToCart } from "../../redux/cartSlice";

const Favourites = () => {

    const dispatch = useDispatch()

    const { filteredFavourites } = useSelector(
        state => state.favourite
    )

    const flatListRef = useRef()


    useEffect(() => {

        let index = 0

        const interval = setInterval(() => {

            index += 10

            if (index < filteredFavourites.length) {

                flatListRef.current?.scrollToIndex({
                    index,
                    animated: true
                })

            }

        }, 4000)

        return () => clearInterval(interval)

    }, [filteredFavourites])


    const renderItem = ({ item }) => {

        return (

            <View style={styles.card}>

                <Image
                    source={{ uri: item.thumbnail }}
                    style={styles.image}
                />

                <Text style={styles.title}>
                    {item.title}
                </Text>

                <Text>
                    ₹ {item.price}
                </Text>


                <View style={styles.buttonRow}>

                    <TouchableOpacity
                        onPress={() => dispatch(addToCart(item))}
                    >

                        <Text style={styles.cart}>
                            Add to Cart
                        </Text>

                    </TouchableOpacity>


                    <TouchableOpacity
                        onPress={() => dispatch(removeFavourite(item.id))}
                    >

                        <Text style={styles.remove}>
                            Remove
                        </Text>

                    </TouchableOpacity>

                </View>

            </View>

        )

    }

    return (

        <View style={styles.container}>

            <TextInput
                placeholder="Search"
                style={styles.search}
                onChangeText={(text) =>
                    dispatch(searchFavourite(text))
                }
            />


            <View style={styles.sortRow}>

                <TouchableOpacity
                    onPress={() => dispatch(sortFavourite("low"))}
                >
                    <Text>Low Price</Text>
                </TouchableOpacity>


                <TouchableOpacity
                    onPress={() => dispatch(sortFavourite("high"))}
                >
                    <Text>High Price</Text>
                </TouchableOpacity>

            </View>


            <FlatList
                ref={flatListRef}
                data={filteredFavourites}
                renderItem={renderItem}
                numColumns={2}
                keyExtractor={(item) => item.id.toString()}
            />

        </View>

    )

}

export default Favourites


const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 10
    },

    search: {
        borderWidth: 1,
        padding: 10,
        borderRadius: 10,
        marginBottom: 10
    },

    card: {
        flex: 1,
        margin: 8,
        padding: 10,
        backgroundColor: "#fff",
        borderRadius: 10,
        elevation: 4
    },

    image: {
        height: 120,
        resizeMode: "contain"
    },

    title: {
        fontWeight: "bold"
    },

    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10
    },

    cart: {
        color: "green"
    },

    remove: {
        color: "red"
    },

    sortRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 10
    }

})