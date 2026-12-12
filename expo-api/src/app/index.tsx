
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import api from "../services/api";
import type {
  Product,
  ProductResponse,
} from "../types/product";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchProducts = async (query = "") => {
    try {
      setLoading(true);
      setError("");

      const endpoint = query
        ? "/products/search"
        : "/products";

      const response = await api.get<ProductResponse>(endpoint, {
        params: query ? { q: query } : {},
      });

      setProducts(response.data.products);
    } catch (err) {
      setError("Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Products Store</Text>

      <TextInput
        style={styles.input}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />

      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : error ? (
        <Text>{error}</Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.thumbnail }}
                style={styles.image}
                resizeMode="contain"
              />

              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={styles.price}>
                ${item.price}
              </Text>

              <Text style={styles.rating}>
                ⭐ {item.rating}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8fafc",
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
  },
  image: {
    width: "100%",
    height: 130,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  price: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 6,
  },
  rating: {
    marginTop: 5,
  },
});
