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

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, searchProduct, sortProduct } from "../../redux/productSlice";

const ProductList = ({ navigation }) => {

    const dispatch = useDispatch()
    const { filteredProducts, loading } = useSelector(state => state.product)

    const flatListRef = useRef()

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])


    useEffect(() => {
        let index = 0

        const interval = setInterval(() => {
            index += 10

            if (index < filteredProducts.length) {
                flatListRef.current?.scrollToIndex({
                    index,
                    animated: true
                })
            }

        }, 4000)

        return () => clearInterval(interval)

    }, [filteredProducts])


    const renderItem = ({ item }) => {

        const discountPrice =
            item.price - (item.price * item.discountPercentage / 100)

        return (

            <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate("Details", { item })}
            >

                <Image
                    source={{ uri: item.thumbnail }}
                    style={styles.image}
                />

                <Text style={styles.title}>
                    {item.title}
                </Text>

                <Text>
                    ₹ {discountPrice.toFixed(0)}
                </Text>

                <Text style={styles.oldPrice}>
                    ₹ {item.price}
                </Text>

                <Text>
                    ⭐ {item.rating}
                </Text>

            </TouchableOpacity>

        )
    }

    return (

        <View style={styles.container}>

            <TextInput
                placeholder="Search Product"
                style={styles.search}
                onChangeText={(text) => dispatch(searchProduct(text))}
            />

            <View style={styles.sortContainer}>

                <TouchableOpacity
                    onPress={() => dispatch(sortProduct("low"))}
                >
                    <Text>Low Price</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => dispatch(sortProduct("high"))}
                >
                    <Text>High Price</Text>
                </TouchableOpacity>

            </View>

            <FlatList
                ref={flatListRef}
                data={filteredProducts}
                renderItem={renderItem}
                numColumns={2}
                keyExtractor={item => item.id.toString()}
            />

        </View>

    )

}

export default ProductList

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 10
    },

    search: {
        borderWidth: 1,
        marginBottom: 10,
        padding: 10,
        borderRadius: 8
    },

    card: {
        flex: 1,
        margin: 8,
        padding: 10,
        backgroundColor: "#fff",
        borderRadius: 10,
        elevation: 5
    },

    image: {
        height: 120,
        resizeMode: "contain"
    },

    title: {
        fontWeight: "bold"
    },

    oldPrice: {
        textDecorationLine: "line-through",
        color: "gray"
    },

    sortContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 10
    }

})