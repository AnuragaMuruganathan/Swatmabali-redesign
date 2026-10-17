export const cafe = {
  title: "Swatma Cafe",
  tagline: "Eat Clean. Feel Aligned",
  hero: "/assets/cafe/swatma-cafe-hero.jpg",
  foodStrip: [
    "/assets/cafe/cafe-food-1.jpg",
    "/assets/cafe/cafe-food-2.jpg",
    "/assets/cafe/cafe-food-3.jpg",
    "/assets/cafe/cafe-food-4.jpg",
  ],
  introHeading: "Healthy, wholesome vegetarian meals designed for mindful, conscious living.",
  tags: ["Gluten Free Food", "Healthy Food Options", "Vegan Friendly options", "Indian Food"],
  soulHeading: "Where Every Bite Resonates with the Soul",
  soulText:
    "Nourishing your body, fueling your spirit, and celebrating the art of clean, vibrant eating. At Swatma, we bridge the ancient wisdom of Indian flavors with the modern demands of a fitness led lifestyle offering a sanctuary of 100% Gluten Free, Vegan Friendly, and nutrient dense choices designed to sustain your flow from the mat to the world.",
  dishes: [
    {
      title: "North Indian Thali",
      desc: "Authentic North Indian thali with flavorful curries, rice, and traditional feast",
      image: "/assets/cafe/thali1.jpg",
    },
    {
      title: "Swatma Acai",
      desc: "Delicious acai bowl topped with berries and nuts, energizing and refreshing breakfast.",
      image: "/assets/cafe/thali2.jpg",
    },
    {
      title: "Stir fried Quinoa",
      desc: "Nutritious stir-fried quinoa with fresh vegetables, protein-packed wholesome meal option.",
      image: "/assets/cafe/thali3.jpg",
    },
    {
      title: "Watermelon Burrata",
      desc: "Refreshing watermelon burrata salad light and healthy summer treat.",
      image: "/assets/cafe/thali4.jpg",
    },
    {
      title: "Idli Sambhar",
      desc: "Soft steamed idli served with flavorful sambhar, authentic South Indian breakfast",
      image: "/assets/cafe/thali5.jpg",
    },
  ],
  vibesImage: "/assets/cafe/swatma-cafe-video.jpg",
  vibesHeading: ["Good vibes,", "great food,", "and endless", "inspiration."],
  // 5 and 7 are near-duplicate exterior shots of 3
  gallery: [1, 2, 3, 4, 6, 8].map((n) => `/assets/cafe/cafe-gallery-${n}.jpg`),
};
