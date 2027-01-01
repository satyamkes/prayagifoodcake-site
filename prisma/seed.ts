import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    {
      name: "Birthday Cakes",
      slug: "birthday-cakes",
      description:
        "Hand-crafted celebration cakes with real buttercream, Belgian couverture, and custom inscriptions.",
      imageUrl: "/images/cakes/cake-butterfly-birthday.jpg",
      displayOrder: 1,
    },
    {
      name: "Wedding Cakes",
      slug: "wedding-cakes",
      description:
        "Bespoke multi-tiered centerpieces crafted to match your ceremony palette and flavor preferences.",
      imageUrl: "/images/cakes/cake-25th-red-drip-tier.jpg",
      displayOrder: 2,
    },
    {
      name: "Photo Cakes",
      slug: "photo-cakes",
      description:
        "Crisp edible-ink prints on fresh cream and truffle bases for cherished family milestones.",
      imageUrl: "/images/cakes/cake-cricket-virat.jpg",
      displayOrder: 3,
    },
    {
      name: "Theme Cakes",
      slug: "theme-cakes",
      description:
        "Custom sculpted and hand-piped designs tailored to your story, hobbies, and celebrations.",
      imageUrl: "/images/theme-krishna-cake.jpg",
      displayOrder: 4,
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        imageUrl: cat.imageUrl,
        displayOrder: cat.displayOrder,
      },
      create: cat,
    });
  }

  const birthday = await prisma.category.findUniqueOrThrow({
    where: { slug: "birthday-cakes" },
  });
  const wedding = await prisma.category.findUniqueOrThrow({
    where: { slug: "wedding-cakes" },
  });
  const photo = await prisma.category.findUniqueOrThrow({
    where: { slug: "photo-cakes" },
  });
  const theme = await prisma.category.findUniqueOrThrow({
    where: { slug: "theme-cakes" },
  });

  const sampleCakes = [
    {
      name: "Butterfly Pastel Birthday Cake",
      slug: "butterfly-pastel-birthday-cake",
      description:
        "Delicate pastel buttercream swirls, edible butterflies, and festive sprinkles crafted fresh for joyful birthdays.",
      price: 599,
      imageUrl: "/images/cakes/cake-butterfly-birthday.jpg",
      categoryId: birthday.id,
      isEgglessAvailable: true,
    },
    {
      name: "Cricket Champion Photo & Theme Cake",
      slug: "cricket-champion-photo-theme-cake",
      description:
        "Custom cricket pitch buttercream, metallic spheres, and crisp edible/topper artwork for cricket fans.",
      price: 699,
      imageUrl: "/images/cakes/cake-cricket-virat.jpg",
      categoryId: photo.id,
      isEgglessAvailable: true,
    },
    {
      name: "Royal 25th Anniversary Red Drip Tier",
      slug: "royal-25th-anniversary-red-drip-tier",
      description:
        "Two-tier fresh cream masterpiece adorned with crimson glaze drips, pearl accents, and fresh red roses.",
      price: 799,
      imageUrl: "/images/cakes/cake-25th-red-drip-tier.jpg",
      categoryId: wedding.id,
      isEgglessAvailable: true,
    },
    {
      name: "Classic Red Velvet Birthday Cake",
      slug: "classic-red-velvet-birthday-cake",
      description:
        "Velvety cocoa-crimson sponge finished with red velvet crumbs and whipped cream rosettes.",
      price: 549,
      imageUrl: "/images/cakes/cake-red-velvet-birthday.jpg",
      categoryId: birthday.id,
      isEgglessAvailable: true,
    },
    {
      name: "Ombre Buttercream Rose Bouquet",
      slug: "ombre-buttercream-rose-bouquet",
      description:
        "Hand-piped peach, blush pink, and ivory buttercream roses finished with edible silver pearls.",
      price: 749,
      imageUrl: "/images/cakes/cake-floral-rosette.jpg",
      categoryId: wedding.id,
      isEgglessAvailable: true,
    },
    {
      name: "Minimalist Fresh Cream & Rose Cake",
      slug: "minimalist-fresh-cream-rose-cake",
      description:
        "Silky vanilla bean fresh cream bordered with fruit glaze pearls and a classic fresh crimson rose.",
      price: 499,
      imageUrl: "/images/cakes/cake-classic-rose-cream.jpg",
      categoryId: birthday.id,
      isEgglessAvailable: true,
    },
    {
      name: "Three-Tier Floral Anniversary Centerpiece",
      slug: "three-tier-floral-anniversary-centerpiece",
      description:
        "Grand three-tier celebration cake customized with silver leaf, piped borders, and statement floral topper.",
      price: 849,
      imageUrl: "/images/cakes/cake-three-tier-love.jpg",
      categoryId: wedding.id,
      isEgglessAvailable: true,
    },
    {
      name: "Shri Krishna Janmashtami Theme Cake",
      slug: "shri-krishna-janmashtami-theme-cake",
      description:
        "Custom festive theme cake with peacock feather, butter-filled matki detail, and hand-textured waves.",
      price: 749,
      imageUrl: "/images/theme-krishna-cake.jpg",
      categoryId: theme.id,
      isEgglessAvailable: true,
    },
  ];

  for (const cake of sampleCakes) {
    await prisma.cake.upsert({
      where: { slug: cake.slug },
      update: {
        name: cake.name,
        description: cake.description,
        price: cake.price,
        imageUrl: cake.imageUrl,
        categoryId: cake.categoryId,
      },
      create: cake,
    });
  }

  console.log("Seeded PrayagiFood Cakes categories and 8 signature cakes.");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
