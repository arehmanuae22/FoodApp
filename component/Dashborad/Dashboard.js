import Api from "../Api/restaurants";
import Icon from "react-native-vector-icons/MaterialIcons";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";

const Dashboard = () => {
  const navigation = useNavigation();

  const [restaurant, setRestaurant] = useState([]);
  const [greetingmessage, setGreatingMessage] = useState("");
  const [search, setSearch] = useState("");

  // Get restaurant data
  useEffect(() => {
    setRestaurant(Api?.[0]?.restaurants || []);
  }, []);

  // Greeting message
  useEffect(() => {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
      setGreatingMessage("Good Morning");
    } else if (currentHour < 17) {
      setGreatingMessage("Good Afternoon");
    } else {
      setGreatingMessage("Good Evening");
    }
  }, []);

  // Search restaurants
  const filteredRestaurants = restaurant.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.cont1}>
        <View style={styles.cont1_1}>
          <TouchableOpacity style={styles.menuicon}>
            <Icon name="menu" size={28} color="#333" />
          </TouchableOpacity>

          <View style={styles.location}>
            <Text style={styles.deliverText}>Deliver to</Text>

            <View style={styles.locationRow}>
              <Icon name="location-on" size={18} color="#FF7622" />
              <Text style={styles.locationText}>Los Angeles</Text>
              <Icon name="keyboard-arrow-down" size={20} color="#333" />
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => navigation.navigate("Cart")}
        >
          <Icon name="shopping-cart" size={26} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Greeting */}
      <View style={styles.userinfo}>
        <Text style={styles.header}>
          Hey John,{" "}
          <Text style={styles.header1}>{greetingmessage}</Text>
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Icon name="search" size={24} color="#999" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Icon name="close" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.filterButton}>
          <Icon name="tune" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Restaurant Heading */}
      <View style={styles.resturantcont}>
        <Text style={styles.header}>All Restaurants</Text>

        <TouchableOpacity>
          <Text style={styles.header2}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Restaurant List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.restaurantList}
      >
        {filteredRestaurants.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.restaurantCard}
            activeOpacity={0.8}
          >
            <Image
              source={{
                uri:
                  item.imageUrl ||
                  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
              }}
              style={styles.restaurantImage}
            />

            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={styles.restaurantCuisine}>
                {item.cuisine}
              </Text>

              <View style={styles.restaurantDetails}>
                <Text style={styles.restaurantRating}>
                  ⭐ {item.rating}
                </Text>

                <Text style={styles.deliveryTime}>
                  {item.deliveryTime}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {filteredRestaurants.length === 0 && (
        <Text style={styles.noResults}>
          No restaurants found.
        </Text>
      )}
    </ScrollView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  cont1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cont1_1: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  menuicon: {
    width: 50,
    height: 50,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },

  location: {
    justifyContent: "center",
  },

  deliverText: {
    fontSize: 13,
    color: "#999",
    marginBottom: 3,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  locationText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },

  cartIcon: {
    width: 50,
    height: 50,
    backgroundColor: "#FF7622",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },

  userinfo: {
    marginVertical: 20,
  },

  header: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },

  header1: {
    fontSize: 22,
    fontWeight: "600",
    color: "#FF7622",
  },

  header2: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF7622",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 5,
  },

  searchBox: {
    flex: 1,
    height: 55,
    backgroundColor: "#F5F5F5",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#333",
  },

  filterButton: {
    width: 55,
    height: 55,
    backgroundColor: "#FF7622",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },

  resturantcont: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
    alignItems: "center",
  },

  restaurantList: {
    gap: 15,
    paddingBottom: 20,
  },

  restaurantCard: {
    width: 220,
    backgroundColor: "#FFF",
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
    marginBottom: 5,
  },

  restaurantImage: {
    width: "100%",
    height: 130,
    backgroundColor: "#F5F5F5",
  },

  restaurantInfo: {
    padding: 12,
  },

  restaurantName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333",
  },

  restaurantCuisine: {
    fontSize: 13,
    color: "#999",
    marginTop: 5,
  },

  restaurantDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  restaurantRating: {
    fontSize: 13,
    color: "#333",
  },

  deliveryTime: {
    fontSize: 12,
    color: "#777",
  },

  noResults: {
    textAlign: "center",
    color: "#999",
    marginTop: 20,
    fontSize: 15,
  },
});
