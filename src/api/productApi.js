import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const getProducts = () =>
  axios.get(`${BASE_URL}/products`);

export const getCategories = () =>
  axios.get(`${BASE_URL}/products/categories`);

export const getProductByCategory = (category) =>
  axios.get(`${BASE_URL}/products/category/${category}`);