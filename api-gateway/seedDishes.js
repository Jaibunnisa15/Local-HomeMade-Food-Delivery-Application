const axios = require('axios');

const dishes = [
  {
    title: "Veg Margherita Pizza",
    description: "Classic fast food pizza with veg toppings, mozzarella cheese, and authentic sauce.",
    price: 349,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop"
  },
  {
    title: "Pepperoni Meat Pizza",
    description: "Spicy non-veg fast food pizza with fresh mozzarella and premium meat slices.",
    price: 499,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&auto=format&fit=crop"
  },
  {
    title: "Gobi Manchurian",
    description: "Crispy veg cauliflower florets (gobi) tossed in a lip-smacking sweet and spicy sauce.",
    price: 180,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop"
  },
  {
    title: "Chicken Hakka Noodle",
    description: "Delicious fast food non-veg noodle wok-tossed with egg, chicken strips, and veggies.",
    price: 220,
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800&auto=format&fit=crop"
  },
  {
    title: "Veg Spring Rolls",
    description: "Crunchy fast food veg roll filled with fresh cabbage, carrots, and spring onions.",
    price: 120,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop"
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
