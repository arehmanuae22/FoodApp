const  Api  =[
{
  "apiName": "Local Food Delivery Demo API",
  "version": "1.0.0",
  "currency": "AED",
  "timezone": "Asia/Dubai",
  "note": "All restaurant names, menus, prices, ratings and addresses are fictional demo data.",
  "restaurants": [
    {
      "id": "r001",
      "name": "Desert Bite",
      "cuisine": "Fast Food",
      "description": "Fast Food food prepared fresh at Desert Bite.",
      "address": "Demo location 1, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.5,
      "deliveryTime": "20-30 min",
      "deliveryFee": 5,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "07:00",
        "close": "22:00",
        "closesNextDay": false,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r001-p01",
          "name": "Classic Beef Burger",
          "description": "Freshly prepared classic beef burger from Desert Bite.",
          "category": "Burgers",
          "price": 24,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p02",
          "name": "Crispy Chicken Burger",
          "description": "Freshly prepared crispy chicken burger from Desert Bite.",
          "category": "Burgers",
          "price": 22,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p03",
          "name": "Double Cheese Burger",
          "description": "Freshly prepared double cheese burger from Desert Bite.",
          "category": "Burgers",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p04",
          "name": "Chicken Zinger",
          "description": "Freshly prepared chicken zinger from Desert Bite.",
          "category": "Burgers",
          "price": 25,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p05",
          "name": "French Fries",
          "description": "Freshly prepared french fries from Desert Bite.",
          "category": "Sides",
          "price": 10,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p06",
          "name": "Loaded Cheese Fries",
          "description": "Freshly prepared loaded cheese fries from Desert Bite.",
          "category": "Sides",
          "price": 18,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p07",
          "name": "Chicken Nuggets (6 pcs)",
          "description": "Freshly prepared chicken nuggets (6 pcs) from Desert Bite.",
          "category": "Sides",
          "price": 16,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p08",
          "name": "BBQ Wings (6 pcs)",
          "description": "Freshly prepared bbq wings (6 pcs) from Desert Bite.",
          "category": "Wings",
          "price": 23,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p09",
          "name": "Spicy Wings (8 pcs)",
          "description": "Freshly prepared spicy wings (8 pcs) from Desert Bite.",
          "category": "Wings",
          "price": 28,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p10",
          "name": "Club Sandwich",
          "description": "Freshly prepared club sandwich from Desert Bite.",
          "category": "Sandwiches",
          "price": 21,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p11",
          "name": "Grilled Chicken Wrap",
          "description": "Freshly prepared grilled chicken wrap from Desert Bite.",
          "category": "Sandwiches",
          "price": 19,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p12",
          "name": "Fish Burger",
          "description": "Freshly prepared fish burger from Desert Bite.",
          "category": "Burgers",
          "price": 23,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p13",
          "name": "Onion Rings",
          "description": "Freshly prepared onion rings from Desert Bite.",
          "category": "Sides",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p14",
          "name": "Chocolate Milkshake",
          "description": "Freshly prepared chocolate milkshake from Desert Bite.",
          "category": "Drinks",
          "price": 16,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r001-p15",
          "name": "Soft Drink",
          "description": "Freshly prepared soft drink from Desert Bite.",
          "category": "Drinks",
          "price": 6,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r002",
      "name": "Karachi Kitchen",
      "cuisine": "Pakistani",
      "description": "Pakistani food prepared fresh at Karachi Kitchen.",
      "address": "Demo location 2, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.6,
      "deliveryTime": "25-35 min",
      "deliveryFee": 6,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "09:00",
        "close": "00:00",
        "closesNextDay": true,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r002-p01",
          "name": "Chicken Biryani",
          "description": "Freshly prepared chicken biryani from Karachi Kitchen.",
          "category": "Rice",
          "price": 25,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p02",
          "name": "Beef Biryani",
          "description": "Freshly prepared beef biryani from Karachi Kitchen.",
          "category": "Rice",
          "price": 29,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p03",
          "name": "Chicken Karahi",
          "description": "Freshly prepared chicken karahi from Karachi Kitchen.",
          "category": "Curries",
          "price": 42,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p04",
          "name": "Mutton Karahi",
          "description": "Freshly prepared mutton karahi from Karachi Kitchen.",
          "category": "Curries",
          "price": 58,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p05",
          "name": "Chicken Tikka",
          "description": "Freshly prepared chicken tikka from Karachi Kitchen.",
          "category": "BBQ",
          "price": 32,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p06",
          "name": "Seekh Kebab",
          "description": "Freshly prepared seekh kebab from Karachi Kitchen.",
          "category": "BBQ",
          "price": 28,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p07",
          "name": "Chicken Pulao",
          "description": "Freshly prepared chicken pulao from Karachi Kitchen.",
          "category": "Rice",
          "price": 24,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p08",
          "name": "Nihari",
          "description": "Freshly prepared nihari from Karachi Kitchen.",
          "category": "Curries",
          "price": 35,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p09",
          "name": "Haleem",
          "description": "Freshly prepared haleem from Karachi Kitchen.",
          "category": "Curries",
          "price": 26,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p10",
          "name": "Chapli Kebab",
          "description": "Freshly prepared chapli kebab from Karachi Kitchen.",
          "category": "BBQ",
          "price": 30,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p11",
          "name": "Garlic Naan",
          "description": "Freshly prepared garlic naan from Karachi Kitchen.",
          "category": "Bread",
          "price": 5,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p12",
          "name": "Butter Naan",
          "description": "Freshly prepared butter naan from Karachi Kitchen.",
          "category": "Bread",
          "price": 6,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p13",
          "name": "Daal Fry",
          "description": "Freshly prepared daal fry from Karachi Kitchen.",
          "category": "Vegetarian",
          "price": 18,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p14",
          "name": "Raita",
          "description": "Freshly prepared raita from Karachi Kitchen.",
          "category": "Sides",
          "price": 5,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r002-p15",
          "name": "Kheer",
          "description": "Freshly prepared kheer from Karachi Kitchen.",
          "category": "Desserts",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r003",
      "name": "Pasta Avenue",
      "cuisine": "Italian",
      "description": "Italian food prepared fresh at Pasta Avenue.",
      "address": "Demo location 3, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.4,
      "deliveryTime": "30-40 min",
      "deliveryFee": 7,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "11:00",
        "close": "03:00",
        "closesNextDay": true,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r003-p01",
          "name": "Margherita Pizza",
          "description": "Freshly prepared margherita pizza from Pasta Avenue.",
          "category": "Pizza",
          "price": 32,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p02",
          "name": "Pepperoni Pizza",
          "description": "Freshly prepared pepperoni pizza from Pasta Avenue.",
          "category": "Pizza",
          "price": 39,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p03",
          "name": "Four Cheese Pizza",
          "description": "Freshly prepared four cheese pizza from Pasta Avenue.",
          "category": "Pizza",
          "price": 42,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p04",
          "name": "Alfredo Chicken Pasta",
          "description": "Freshly prepared alfredo chicken pasta from Pasta Avenue.",
          "category": "Pasta",
          "price": 36,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p05",
          "name": "Arrabbiata Pasta",
          "description": "Freshly prepared arrabbiata pasta from Pasta Avenue.",
          "category": "Pasta",
          "price": 31,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p06",
          "name": "Beef Lasagna",
          "description": "Freshly prepared beef lasagna from Pasta Avenue.",
          "category": "Pasta",
          "price": 40,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p07",
          "name": "Pesto Pasta",
          "description": "Freshly prepared pesto pasta from Pasta Avenue.",
          "category": "Pasta",
          "price": 34,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p08",
          "name": "Chicken Parmesan",
          "description": "Freshly prepared chicken parmesan from Pasta Avenue.",
          "category": "Mains",
          "price": 44,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p09",
          "name": "Garlic Bread",
          "description": "Freshly prepared garlic bread from Pasta Avenue.",
          "category": "Sides",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p10",
          "name": "Bruschetta",
          "description": "Freshly prepared bruschetta from Pasta Avenue.",
          "category": "Starters",
          "price": 17,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p11",
          "name": "Mushroom Risotto",
          "description": "Freshly prepared mushroom risotto from Pasta Avenue.",
          "category": "Mains",
          "price": 38,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p12",
          "name": "Caesar Salad",
          "description": "Freshly prepared caesar salad from Pasta Avenue.",
          "category": "Salads",
          "price": 23,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p13",
          "name": "Tiramisu",
          "description": "Freshly prepared tiramisu from Pasta Avenue.",
          "category": "Desserts",
          "price": 19,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p14",
          "name": "Panna Cotta",
          "description": "Freshly prepared panna cotta from Pasta Avenue.",
          "category": "Desserts",
          "price": 17,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r003-p15",
          "name": "Fresh Lemonade",
          "description": "Freshly prepared fresh lemonade from Pasta Avenue.",
          "category": "Drinks",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r004",
      "name": "Tokyo Bowl",
      "cuisine": "Japanese",
      "description": "Japanese food prepared fresh at Tokyo Bowl.",
      "address": "Demo location 4, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.7,
      "deliveryTime": "35-45 min",
      "deliveryFee": 0,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "11:00",
        "close": "23:00",
        "closesNextDay": false,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r004-p01",
          "name": "Chicken Teriyaki Bowl",
          "description": "Freshly prepared chicken teriyaki bowl from Tokyo Bowl.",
          "category": "Rice Bowls",
          "price": 34,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p02",
          "name": "Salmon Teriyaki",
          "description": "Freshly prepared salmon teriyaki from Tokyo Bowl.",
          "category": "Rice Bowls",
          "price": 42,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p03",
          "name": "California Roll (8 pcs)",
          "description": "Freshly prepared california roll (8 pcs) from Tokyo Bowl.",
          "category": "Sushi",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p04",
          "name": "Salmon Roll (8 pcs)",
          "description": "Freshly prepared salmon roll (8 pcs) from Tokyo Bowl.",
          "category": "Sushi",
          "price": 35,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p05",
          "name": "Tuna Nigiri (4 pcs)",
          "description": "Freshly prepared tuna nigiri (4 pcs) from Tokyo Bowl.",
          "category": "Sushi",
          "price": 32,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p06",
          "name": "Chicken Katsu",
          "description": "Freshly prepared chicken katsu from Tokyo Bowl.",
          "category": "Mains",
          "price": 38,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p07",
          "name": "Beef Ramen",
          "description": "Freshly prepared beef ramen from Tokyo Bowl.",
          "category": "Noodles",
          "price": 40,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p08",
          "name": "Chicken Ramen",
          "description": "Freshly prepared chicken ramen from Tokyo Bowl.",
          "category": "Noodles",
          "price": 36,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p09",
          "name": "Vegetable Udon",
          "description": "Freshly prepared vegetable udon from Tokyo Bowl.",
          "category": "Noodles",
          "price": 30,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p10",
          "name": "Edamame",
          "description": "Freshly prepared edamame from Tokyo Bowl.",
          "category": "Starters",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p11",
          "name": "Miso Soup",
          "description": "Freshly prepared miso soup from Tokyo Bowl.",
          "category": "Starters",
          "price": 10,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p12",
          "name": "Tempura Shrimp",
          "description": "Freshly prepared tempura shrimp from Tokyo Bowl.",
          "category": "Starters",
          "price": 28,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p13",
          "name": "Gyoza (6 pcs)",
          "description": "Freshly prepared gyoza (6 pcs) from Tokyo Bowl.",
          "category": "Starters",
          "price": 22,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p14",
          "name": "Mochi (3 pcs)",
          "description": "Freshly prepared mochi (3 pcs) from Tokyo Bowl.",
          "category": "Desserts",
          "price": 18,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r004-p15",
          "name": "Matcha Latte",
          "description": "Freshly prepared matcha latte from Tokyo Bowl.",
          "category": "Drinks",
          "price": 19,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r005",
      "name": "Spice Route",
      "cuisine": "Indian",
      "description": "Indian food prepared fresh at Spice Route.",
      "address": "Demo location 5, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.3,
      "deliveryTime": "20-30 min",
      "deliveryFee": 5,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "07:00",
        "close": "00:00",
        "closesNextDay": true,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r005-p01",
          "name": "Butter Chicken",
          "description": "Freshly prepared butter chicken from Spice Route.",
          "category": "Curries",
          "price": 34,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p02",
          "name": "Chicken Tikka Masala",
          "description": "Freshly prepared chicken tikka masala from Spice Route.",
          "category": "Curries",
          "price": 36,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p03",
          "name": "Paneer Butter Masala",
          "description": "Freshly prepared paneer butter masala from Spice Route.",
          "category": "Vegetarian",
          "price": 30,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p04",
          "name": "Dal Makhani",
          "description": "Freshly prepared dal makhani from Spice Route.",
          "category": "Vegetarian",
          "price": 25,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p05",
          "name": "Chicken Biryani",
          "description": "Freshly prepared chicken biryani from Spice Route.",
          "category": "Rice",
          "price": 32,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p06",
          "name": "Veg Biryani",
          "description": "Freshly prepared veg biryani from Spice Route.",
          "category": "Rice",
          "price": 26,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p07",
          "name": "Lamb Rogan Josh",
          "description": "Freshly prepared lamb rogan josh from Spice Route.",
          "category": "Curries",
          "price": 42,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p08",
          "name": "Tandoori Chicken",
          "description": "Freshly prepared tandoori chicken from Spice Route.",
          "category": "Tandoor",
          "price": 39,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p09",
          "name": "Chicken Seekh Kebab",
          "description": "Freshly prepared chicken seekh kebab from Spice Route.",
          "category": "Tandoor",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p10",
          "name": "Garlic Naan",
          "description": "Freshly prepared garlic naan from Spice Route.",
          "category": "Bread",
          "price": 6,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p11",
          "name": "Cheese Naan",
          "description": "Freshly prepared cheese naan from Spice Route.",
          "category": "Bread",
          "price": 10,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p12",
          "name": "Samosa (2 pcs)",
          "description": "Freshly prepared samosa (2 pcs) from Spice Route.",
          "category": "Starters",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p13",
          "name": "Onion Bhaji",
          "description": "Freshly prepared onion bhaji from Spice Route.",
          "category": "Starters",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p14",
          "name": "Gulab Jamun",
          "description": "Freshly prepared gulab jamun from Spice Route.",
          "category": "Desserts",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r005-p15",
          "name": "Mango Lassi",
          "description": "Freshly prepared mango lassi from Spice Route.",
          "category": "Drinks",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r006",
      "name": "The Grill House",
      "cuisine": "American",
      "description": "American food prepared fresh at The Grill House.",
      "address": "Demo location 6, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.5,
      "deliveryTime": "25-35 min",
      "deliveryFee": 8,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "09:00",
        "close": "22:00",
        "closesNextDay": false,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r006-p01",
          "name": "Classic Beef Steak",
          "description": "Freshly prepared classic beef steak from The Grill House.",
          "category": "Grill",
          "price": 65,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p02",
          "name": "BBQ Beef Ribs",
          "description": "Freshly prepared bbq beef ribs from The Grill House.",
          "category": "Grill",
          "price": 72,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p03",
          "name": "Grilled Chicken Breast",
          "description": "Freshly prepared grilled chicken breast from The Grill House.",
          "category": "Grill",
          "price": 39,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p04",
          "name": "Classic Cheeseburger",
          "description": "Freshly prepared classic cheeseburger from The Grill House.",
          "category": "Burgers",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p05",
          "name": "Mushroom Swiss Burger",
          "description": "Freshly prepared mushroom swiss burger from The Grill House.",
          "category": "Burgers",
          "price": 34,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p06",
          "name": "Buffalo Wings (8 pcs)",
          "description": "Freshly prepared buffalo wings (8 pcs) from The Grill House.",
          "category": "Wings",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p07",
          "name": "BBQ Wings (8 pcs)",
          "description": "Freshly prepared bbq wings (8 pcs) from The Grill House.",
          "category": "Wings",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p08",
          "name": "Mac and Cheese",
          "description": "Freshly prepared mac and cheese from The Grill House.",
          "category": "Sides",
          "price": 22,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p09",
          "name": "Loaded Potato Skins",
          "description": "Freshly prepared loaded potato skins from The Grill House.",
          "category": "Sides",
          "price": 24,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p10",
          "name": "Coleslaw",
          "description": "Freshly prepared coleslaw from The Grill House.",
          "category": "Sides",
          "price": 9,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p11",
          "name": "Caesar Salad",
          "description": "Freshly prepared caesar salad from The Grill House.",
          "category": "Salads",
          "price": 24,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p12",
          "name": "Chicken Tenders",
          "description": "Freshly prepared chicken tenders from The Grill House.",
          "category": "Mains",
          "price": 27,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p13",
          "name": "Onion Rings",
          "description": "Freshly prepared onion rings from The Grill House.",
          "category": "Sides",
          "price": 13,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p14",
          "name": "New York Cheesecake",
          "description": "Freshly prepared new york cheesecake from The Grill House.",
          "category": "Desserts",
          "price": 20,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r006-p15",
          "name": "Iced Tea",
          "description": "Freshly prepared iced tea from The Grill House.",
          "category": "Drinks",
          "price": 10,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r007",
      "name": "Shawarma Street",
      "cuisine": "Middle Eastern",
      "description": "Middle Eastern food prepared fresh at Shawarma Street.",
      "address": "Demo location 7, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.6,
      "deliveryTime": "30-40 min",
      "deliveryFee": 4,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "07:00",
        "close": "03:00",
        "closesNextDay": true,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r007-p01",
          "name": "Chicken Shawarma Wrap",
          "description": "Freshly prepared chicken shawarma wrap from Shawarma Street.",
          "category": "Shawarma",
          "price": 16,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p02",
          "name": "Beef Shawarma Wrap",
          "description": "Freshly prepared beef shawarma wrap from Shawarma Street.",
          "category": "Shawarma",
          "price": 19,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p03",
          "name": "Chicken Shawarma Plate",
          "description": "Freshly prepared chicken shawarma plate from Shawarma Street.",
          "category": "Plates",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p04",
          "name": "Mixed Grill Plate",
          "description": "Freshly prepared mixed grill plate from Shawarma Street.",
          "category": "Grills",
          "price": 48,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p05",
          "name": "Lamb Kofta",
          "description": "Freshly prepared lamb kofta from Shawarma Street.",
          "category": "Grills",
          "price": 38,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p06",
          "name": "Chicken Shish Tawook",
          "description": "Freshly prepared chicken shish tawook from Shawarma Street.",
          "category": "Grills",
          "price": 35,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p07",
          "name": "Falafel Sandwich",
          "description": "Freshly prepared falafel sandwich from Shawarma Street.",
          "category": "Vegetarian",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p08",
          "name": "Falafel Plate",
          "description": "Freshly prepared falafel plate from Shawarma Street.",
          "category": "Vegetarian",
          "price": 23,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p09",
          "name": "Hummus",
          "description": "Freshly prepared hummus from Shawarma Street.",
          "category": "Sides",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p10",
          "name": "Mutabbal",
          "description": "Freshly prepared mutabbal from Shawarma Street.",
          "category": "Sides",
          "price": 15,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p11",
          "name": "Tabbouleh",
          "description": "Freshly prepared tabbouleh from Shawarma Street.",
          "category": "Salads",
          "price": 16,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p12",
          "name": "Fattoush",
          "description": "Freshly prepared fattoush from Shawarma Street.",
          "category": "Salads",
          "price": 17,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p13",
          "name": "Cheese Manakish",
          "description": "Freshly prepared cheese manakish from Shawarma Street.",
          "category": "Bakery",
          "price": 15,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p14",
          "name": "Lentil Soup",
          "description": "Freshly prepared lentil soup from Shawarma Street.",
          "category": "Starters",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r007-p15",
          "name": "Fresh Mint Lemonade",
          "description": "Freshly prepared fresh mint lemonade from Shawarma Street.",
          "category": "Drinks",
          "price": 13,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r008",
      "name": "Green Garden Cafe",
      "cuisine": "Healthy",
      "description": "Healthy food prepared fresh at Green Garden Cafe.",
      "address": "Demo location 8, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.2,
      "deliveryTime": "35-45 min",
      "deliveryFee": 6,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "09:00",
        "close": "21:00",
        "closesNextDay": false,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r008-p01",
          "name": "Grilled Chicken Salad",
          "description": "Freshly prepared grilled chicken salad from Green Garden Cafe.",
          "category": "Salads",
          "price": 29,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p02",
          "name": "Quinoa Avocado Bowl",
          "description": "Freshly prepared quinoa avocado bowl from Green Garden Cafe.",
          "category": "Bowls",
          "price": 32,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p03",
          "name": "Salmon Poke Bowl",
          "description": "Freshly prepared salmon poke bowl from Green Garden Cafe.",
          "category": "Bowls",
          "price": 42,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p04",
          "name": "Falafel Power Bowl",
          "description": "Freshly prepared falafel power bowl from Green Garden Cafe.",
          "category": "Bowls",
          "price": 27,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p05",
          "name": "Chicken Caesar Wrap",
          "description": "Freshly prepared chicken caesar wrap from Green Garden Cafe.",
          "category": "Wraps",
          "price": 25,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p06",
          "name": "Tuna Sandwich",
          "description": "Freshly prepared tuna sandwich from Green Garden Cafe.",
          "category": "Sandwiches",
          "price": 24,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p07",
          "name": "Avocado Toast",
          "description": "Freshly prepared avocado toast from Green Garden Cafe.",
          "category": "Breakfast",
          "price": 22,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p08",
          "name": "Greek Yogurt Parfait",
          "description": "Freshly prepared greek yogurt parfait from Green Garden Cafe.",
          "category": "Breakfast",
          "price": 18,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p09",
          "name": "Overnight Oats",
          "description": "Freshly prepared overnight oats from Green Garden Cafe.",
          "category": "Breakfast",
          "price": 17,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p10",
          "name": "Roasted Vegetable Bowl",
          "description": "Freshly prepared roasted vegetable bowl from Green Garden Cafe.",
          "category": "Bowls",
          "price": 26,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p11",
          "name": "Lentil Soup",
          "description": "Freshly prepared lentil soup from Green Garden Cafe.",
          "category": "Soups",
          "price": 16,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p12",
          "name": "Fresh Fruit Cup",
          "description": "Freshly prepared fresh fruit cup from Green Garden Cafe.",
          "category": "Sides",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p13",
          "name": "Green Smoothie",
          "description": "Freshly prepared green smoothie from Green Garden Cafe.",
          "category": "Drinks",
          "price": 19,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p14",
          "name": "Mango Smoothie",
          "description": "Freshly prepared mango smoothie from Green Garden Cafe.",
          "category": "Drinks",
          "price": 18,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r008-p15",
          "name": "Protein Energy Bites",
          "description": "Freshly prepared protein energy bites from Green Garden Cafe.",
          "category": "Snacks",
          "price": 15,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1512621776951-a57141f2e?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r009",
      "name": "Seafood Harbor",
      "cuisine": "Seafood",
      "description": "Seafood food prepared fresh at Seafood Harbor.",
      "address": "Demo location 9, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.4,
      "deliveryTime": "20-30 min",
      "deliveryFee": 7,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "11:00",
        "close": "00:00",
        "closesNextDay": true,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r009-p01",
          "name": "Grilled Sea Bass",
          "description": "Freshly prepared grilled sea bass from Seafood Harbor.",
          "category": "Mains",
          "price": 59,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p02",
          "name": "Fish and Chips",
          "description": "Freshly prepared fish and chips from Seafood Harbor.",
          "category": "Mains",
          "price": 39,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p03",
          "name": "Garlic Butter Prawns",
          "description": "Freshly prepared garlic butter prawns from Seafood Harbor.",
          "category": "Mains",
          "price": 48,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p04",
          "name": "Seafood Paella",
          "description": "Freshly prepared seafood paella from Seafood Harbor.",
          "category": "Rice",
          "price": 62,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p05",
          "name": "Grilled Salmon",
          "description": "Freshly prepared grilled salmon from Seafood Harbor.",
          "category": "Mains",
          "price": 55,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p06",
          "name": "Shrimp Tempura",
          "description": "Freshly prepared shrimp tempura from Seafood Harbor.",
          "category": "Starters",
          "price": 29,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p07",
          "name": "Calamari Rings",
          "description": "Freshly prepared calamari rings from Seafood Harbor.",
          "category": "Starters",
          "price": 27,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p08",
          "name": "Tuna Poke Bowl",
          "description": "Freshly prepared tuna poke bowl from Seafood Harbor.",
          "category": "Bowls",
          "price": 38,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p09",
          "name": "Lobster Roll",
          "description": "Freshly prepared lobster roll from Seafood Harbor.",
          "category": "Sandwiches",
          "price": 68,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p10",
          "name": "Crab Salad",
          "description": "Freshly prepared crab salad from Seafood Harbor.",
          "category": "Salads",
          "price": 35,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p11",
          "name": "Fish Tacos (3 pcs)",
          "description": "Freshly prepared fish tacos (3 pcs) from Seafood Harbor.",
          "category": "Tacos",
          "price": 32,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p12",
          "name": "Seafood Soup",
          "description": "Freshly prepared seafood soup from Seafood Harbor.",
          "category": "Soups",
          "price": 25,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p13",
          "name": "French Fries",
          "description": "Freshly prepared french fries from Seafood Harbor.",
          "category": "Sides",
          "price": 10,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p14",
          "name": "Lemon Butter Sauce",
          "description": "Freshly prepared lemon butter sauce from Seafood Harbor.",
          "category": "Sides",
          "price": 6,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1515003197210-e0cd7187b5f1?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r009-p15",
          "name": "Fresh Orange Juice",
          "description": "Freshly prepared fresh orange juice from Seafood Harbor.",
          "category": "Drinks",
          "price": 13,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80"
    },
    {
      "id": "r010",
      "name": "Sweet Cravings",
      "cuisine": "Desserts",
      "description": "Desserts food prepared fresh at Sweet Cravings.",
      "address": "Demo location 10, Abu Dhabi, UAE",
      "location": {
        "city": "Abu Dhabi, UAE",
        "country": "United Arab Emirates"
      },
      "rating": 4.8,
      "deliveryTime": "25-35 min",
      "deliveryFee": 5,
      "minimumOrder": 20,
      "isActive": true,
      "openingHours": {
        "open": "09:00",
        "close": "03:00",
        "closesNextDay": true,
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      },
      "menu": [
        {
          "id": "r010-p01",
          "name": "Classic Chocolate Cake",
          "description": "Freshly prepared classic chocolate cake from Sweet Cravings.",
          "category": "Cakes",
          "price": 22,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p02",
          "name": "Red Velvet Slice",
          "description": "Freshly prepared red velvet slice from Sweet Cravings.",
          "category": "Cakes",
          "price": 23,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p03",
          "name": "Lotus Cheesecake",
          "description": "Freshly prepared lotus cheesecake from Sweet Cravings.",
          "category": "Cakes",
          "price": 25,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p04",
          "name": "New York Cheesecake",
          "description": "Freshly prepared new york cheesecake from Sweet Cravings.",
          "category": "Cakes",
          "price": 24,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p05",
          "name": "Belgian Waffle",
          "description": "Freshly prepared belgian waffle from Sweet Cravings.",
          "category": "Waffles",
          "price": 26,
          "isAvailable": true,
          "isPopular": true,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p06",
          "name": "Nutella Pancakes",
          "description": "Freshly prepared nutella pancakes from Sweet Cravings.",
          "category": "Pancakes",
          "price": 28,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p07",
          "name": "Strawberry Crepe",
          "description": "Freshly prepared strawberry crepe from Sweet Cravings.",
          "category": "Crepes",
          "price": 24,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p08",
          "name": "Chocolate Brownie",
          "description": "Freshly prepared chocolate brownie from Sweet Cravings.",
          "category": "Bakery",
          "price": 16,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p09",
          "name": "Cookie Box (4 pcs)",
          "description": "Freshly prepared cookie box (4 pcs) from Sweet Cravings.",
          "category": "Cookies",
          "price": 20,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p10",
          "name": "Chocolate Chip Cookie",
          "description": "Freshly prepared chocolate chip cookie from Sweet Cravings.",
          "category": "Cookies",
          "price": 8,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p11",
          "name": "Vanilla Ice Cream",
          "description": "Freshly prepared vanilla ice cream from Sweet Cravings.",
          "category": "Ice Cream",
          "price": 12,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p12",
          "name": "Mango Sorbet",
          "description": "Freshly prepared mango sorbet from Sweet Cravings.",
          "category": "Ice Cream",
          "price": 14,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p13",
          "name": "Kunafa",
          "description": "Freshly prepared kunafa from Sweet Cravings.",
          "category": "Middle Eastern Sweets",
          "price": 20,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p14",
          "name": "Chocolate Milkshake",
          "description": "Freshly prepared chocolate milkshake from Sweet Cravings.",
          "category": "Drinks",
          "price": 18,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
        },
        {
          "id": "r010-p15",
          "name": "Iced Spanish Latte",
          "description": "Freshly prepared iced spanish latte from Sweet Cravings.",
          "category": "Drinks",
          "price": 19,
          "isAvailable": true,
          "isPopular": false,
          "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
        }
      ],
      "imageUrl": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=80"
    }
  ]
}
]


export default Api;