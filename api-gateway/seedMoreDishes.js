const axios = require('axios');

const dishes = [
  {
    title: "Mutton Dum Biryani",
    description: "Authentic slow-cooked non-veg dum biryani with tender mutton pieces and aromatic spices.",
    price: 350,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?w=800&auto=format&fit=crop"
  },
  {
    title: "Paneer Butter Masala",
    description: "Rich and creamy veg curry made with soft paneer cubes in a tomato-butter gravy.",
    price: 240,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800&auto=format&fit=crop"
  },
  {
    title: "Classic Chicken Burger",
    description: "Juicy fast food chicken burger with a crispy patty, fresh lettuce, and melted cheese.",
    price: 199,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop"
  },
  {
    title: "Grilled Veg Sandwich",
    description: "Healthy fast food veg sandwich loaded with fresh veggies, cheese, and grilled to perfection.",
    price: 110,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop"
  },
  {
    title: "Goan Fish Curry",
    description: "Tangy and spicy non-veg fish curry made with coconut milk and traditional Goan spices.",
    price: 280,
    image: "https://images.unsplash.com/photo-1626200419102-4fc4eb62c0b6?w=800&auto=format&fit=crop"
  },
  {
    title: "Egg Fried Rice",
    description: "Wok-tossed non-veg fried rice with scrambled egg, fresh vegetables, and light soy sauce.",
    price: 160,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop"
  },
  {
    title: "Crispy French Fries",
    description: "Golden and crunchy fast food potato fries, perfectly salted and served hot.",
    price: 90,
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=800&auto=format&fit=crop"
  },
  {
    title: "Mutton Rogan Josh",
    description: "Classic Kashmiri non-veg mutton delicacy cooked in a rich, flavorful red gravy.",
    price: 380,
    image: "https://images.unsplash.com/photo-1565557613262-baabef3a3f05?w=800&auto=format&fit=crop"
  }
];

async function seed() {
  for (const dish of dishes) {
    try {
      await axios.post('http://localhost:4000/api/recipes', dish);
      console.log('Added:', dish.title);
    } catch (err) {
      console.error('Failed to add:', dish.title, err.response ? err.response.data : err.message);
    }
  }
}

seed();
