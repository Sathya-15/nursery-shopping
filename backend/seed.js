const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Plant = require("./models/Plant");

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const defaultImage = "/images/plant.jpg";

    const plants = [
      {
        name: "Tulsi (Holy Basil)",
        price: 50,
        description: "Sacred Indian herb used for health and spiritual purposes.",
        image: defaultImage
      },
      {
        name: "Rose Plant",
        price: 120,
        description: "Beautiful rose plant for your garden.",
        image: defaultImage
      },
      {
        name: "Money Plant",
        price: 90,
        description: "Good luck plant, easy to grow indoors.",
        image: defaultImage
      }
    ];

    await Plant.deleteMany({});
    await Plant.insertMany(plants);

    console.log("🌱 Database seeded successfully with placeholder images!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
