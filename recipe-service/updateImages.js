require('dotenv').config();
const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');

const updates = {
  "Goan Fish Curry": "/images/fish_curry_1774409802287.png",
  "Crispy French Fries": "/images/french_fries_1774409778513.png",
  "Mutton Dum Biryani": "/images/mutton_biryani_1774409883682.png",
  "Mutton Rogan Josh": "/images/mutton_rogan_1774409759412.png",
  "Paneer Butter Masala": "/images/paneer_masala_1774409820175.png"
};

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    for (const [title, imgUrl] of Object.entries(updates)) {
      const res = await Recipe.updateOne({ title }, { $set: { image: imgUrl } });
      console.log(`Updated ${title}: ${res.modifiedCount} documents modified`);
    }
    mongoose.connection.close();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
