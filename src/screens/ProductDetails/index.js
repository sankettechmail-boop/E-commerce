import React, { useState, useRef } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    FlatList,
    Dimensions
} from "react-native";

import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { addFavourite } from "../../redux/favouriteSlice";

const { width } = Dimensions.get("window");

const ProductDetails = ({ route }) => {

    const { item } = route.params

    const dispatch = useDispatch()

    const flatListRef = useRef(null)

    const [showMore, setShowMore] = useState(false)
    const [activeIndex, setActiveIndex] = useState(0)

    const discountPrice =
        item.price - (item.price * item.discountPercentage / 100)


    const onScroll = (event) => {
        const slide = Math.round(
            event.nativeEvent.contentOffset.x / width
        )
        setActiveIndex(slide)
    }


    const renderImage = ({ item }) => {

        return (

            <Image
                source={{ uri: item }}
                style={styles.carouselImage}
            />

        )

    }

    return (

        <ScrollView style={styles.container}>

            {/* Image Carousel */}

            <FlatList
                ref={flatListRef}
                data={item.images}
                renderItem={renderImage}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => index.toString()}
                onScroll={onScroll}
                snapToInterval={width}
                decelerationRate="fast"
                getItemLayout={(data, index) => ({
                    length: width,
                    offset: width * index,
                    index
                })}
            />

            {/* Pagination */}

            <View style={styles.pagination}>

                {
                    item.images.map((_, index) => (

                        <View
                            key={index}
                            style={[
                                styles.dot,
                                activeIndex === index && styles.activeDot
                            ]}
                        />

                    ))
                }

            </View>


            {/* Title */}

            <Text style={styles.title}>
                {item.title}
            </Text>


            {/* Price */}

            <Text style={styles.price}>
                ₹ {discountPrice.toFixed(0)}
            </Text>

            <Text style={styles.oldPrice}>
                ₹ {item.price}
            </Text>


            {/* Rating */}

            <Text style={styles.rating}>
                ⭐ {item.rating}
            </Text>


            {/* Brand */}

            <Text style={styles.brand}>
                Brand : {item.brand}
            </Text>


            {/* Stock */}

            <Text style={styles.stock}>
                Stock : {item.stock}
            </Text>


            {/* Description */}

            <Text
                numberOfLines={showMore ? 0 : 2}
                style={styles.description}
            >
                {item.description}
            </Text>


            <TouchableOpacity
                onPress={() => setShowMore(!showMore)}
            >
                <Text style={styles.readMore}>
                    {showMore ? "Read Less" : "Read More"}
                </Text>
            </TouchableOpacity>



            {/* Add Buttons */}

            <View style={styles.buttonContainer}>

                <TouchableOpacity
                    style={styles.cartBtn}
                    onPress={() => {

                        if (item.stock > 0) {
                            dispatch(addToCart(item))
                        } else {
                            alert("Out of Stock")
                        }

                    }}
                >

                    <Text style={styles.btnText}>
                        Add to Cart
                    </Text>

                </TouchableOpacity>


                <TouchableOpacity
                    style={styles.favBtn}
                    onPress={() => dispatch(addFavourite(item))}
                >

                    <Text style={styles.btnText}>
                        Add Favourite
                    </Text>

                </TouchableOpacity>

            </View>



            {/* Warranty */}

            <Text style={styles.section}>
                Warranty
            </Text>

            <Text>
                1 Year Manufacturer Warranty
            </Text>



            {/* Return Policy */}

            <Text style={styles.section}>
                Return Policy
            </Text>

            <Text>
                7 Days Easy Return
            </Text>



            {/* Reviews */}

            <Text style={styles.section}>
                Reviews
            </Text>


            {
                item.reviews?.map((review, index) => (

                    <View
                        key={index}
                        style={styles.review}
                    >

                        <Text>
                            ⭐ {review.rating}
                        </Text>

                        <Text>
                            {review.comment}
                        </Text>

                        <Text>
                            By {review.reviewerName}
                        </Text>

                    </View>

                ))
            }


        </ScrollView>

    )

}

export default ProductDetails



const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 15,
        backgroundColor: "#fff",
    },

    carouselImage: {
        width: width,
        height: 250,
        resizeMode: "contain"
    },

    pagination: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 10
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 5,
        backgroundColor: "#ccc",
        marginHorizontal: 5
    },

    activeDot: {
        backgroundColor: "#000",
        width: 10,
        height: 10
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10
    },

    price: {
        fontSize: 18,
        color: "green",
        marginTop: 5
    },

    oldPrice: {
        textDecorationLine: "line-through",
        color: "gray"
    },

    rating: {
        marginTop: 5
    },

    brand: {
        marginTop: 5
    },

    stock: {
        marginTop: 5
    },

    description: {
        marginTop: 10
    },

    readMore: {
        color: "blue",
        marginTop: 5
    },

    buttonContainer: {
        flexDirection: "row",
        marginTop: 20
    },

    cartBtn: {
        flex: 1,
        backgroundColor: "#ff9800",
        padding: 15,
        borderRadius: 10,
        marginRight: 10,
        alignItems: "center"
    },

    favBtn: {
        flex: 1,
        backgroundColor: "#ff4081",
        padding: 15,
        borderRadius: 10,
        alignItems: "center"
    },

    btnText: {
        color: "#fff",
        fontWeight: "bold"
    },

    section: {
        marginTop: 20,
        fontWeight: "bold",
        fontSize: 16
    },

    review: {
        marginTop: 10,
        padding: 10,
        backgroundColor: "#f2f2f2",
        borderRadius: 8
    }

})