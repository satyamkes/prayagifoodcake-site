import { prisma } from "@/lib/prisma";
import { StorefrontPage } from "@/components/StorefrontPage";
import type { CakeItem } from "@/components/PreorderModal";

export const dynamic = "force-dynamic";

const FALLBACK_CATEGORIES = [
  {
    id: "cat-birthday",
    name: "Birthday Cakes",
    slug: "birthday-cakes",
    description:
      "Hand-crafted celebration cakes with real buttercream, Belgian couverture, and custom inscriptions.",
    imageUrl: "/images/cakes/cake-butterfly-birthday.jpg",
  },
  {
    id: "cat-wedding",
    name: "Wedding Cakes",
    slug: "wedding-cakes",
    description:
      "Bespoke multi-tiered centerpieces crafted to match your ceremony palette and flavor preferences.",
    imageUrl: "/images/cakes/cake-25th-red-drip-tier.jpg",
  },
  {
    id: "cat-photo",
    name: "Photo Cakes",
    slug: "photo-cakes",
    description:
      "Crisp edible-ink prints on fresh cream and truffle bases for cherished family milestones.",
    imageUrl: "/images/cakes/cake-cricket-virat.jpg",
  },
  {
    id: "cat-theme",
    name: "Theme Cakes",
    slug: "theme-cakes",
    description:
      "Custom sculpted and hand-piped designs tailored to your story, hobbies, and celebrations.",
    imageUrl:
      process.env.NEXT_PUBLIC_THEME_CAKE_IMAGE_URL ||
      "/images/theme-krishna-cake.jpg",
  },
];

const FALLBACK_CAKES: CakeItem[] = [
  {
    id: "cake-butterfly-birthday",
    name: "Butterfly Pastel Birthday Cake",
    slug: "butterfly-pastel-birthday-cake",
    description:
      "Delicate pastel buttercream swirls, edible butterflies, and festive sprinkles crafted fresh for joyful birthdays.",
    price: 599,
    imageUrl: "/images/cakes/cake-butterfly-birthday.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-birthday",
      name: "Birthday Cakes",
      slug: "birthday-cakes",
    },
  },
  {
    id: "cake-cricket-virat",
    name: "Cricket Champion Photo & Theme Cake",
    slug: "cricket-champion-photo-theme-cake",
    description:
      "Custom cricket pitch buttercream, metallic spheres, and crisp edible/topper artwork for cricket fans.",
    price: 699,
    imageUrl: "/images/cakes/cake-cricket-virat.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-photo",
      name: "Photo Cakes",
      slug: "photo-cakes",
    },
  },
  {
    id: "cake-25th-red-drip-tier",
    name: "Royal 25th Anniversary Red Drip Tier",
    slug: "royal-25th-anniversary-red-drip-tier",
    description:
      "Two-tier fresh cream masterpiece adorned with crimson glaze drips, pearl accents, and fresh red roses.",
    price: 799,
    imageUrl: "/images/cakes/cake-25th-red-drip-tier.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-wedding",
      name: "Wedding Cakes",
      slug: "wedding-cakes",
    },
  },
  {
    id: "cake-red-velvet-birthday",
    name: "Classic Red Velvet Birthday Cake",
    slug: "classic-red-velvet-birthday-cake",
    description:
      "Velvety cocoa-crimson sponge finished with red velvet crumbs and whipped cream rosettes.",
    price: 549,
    imageUrl: "/images/cakes/cake-red-velvet-birthday.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-birthday",
      name: "Birthday Cakes",
      slug: "birthday-cakes",
    },
  },
  {
    id: "cake-floral-rosette",
    name: "Ombre Buttercream Rose Bouquet",
    slug: "ombre-buttercream-rose-bouquet",
    description:
      "Hand-piped peach, blush pink, and ivory buttercream roses finished with edible silver pearls.",
    price: 749,
    imageUrl: "/images/cakes/cake-floral-rosette.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-wedding",
      name: "Wedding Cakes",
      slug: "wedding-cakes",
    },
  },
  {
    id: "cake-classic-rose-cream",
    name: "Minimalist Fresh Cream & Rose Cake",
    slug: "minimalist-fresh-cream-rose-cake",
    description:
      "Silky vanilla bean fresh cream bordered with fruit glaze pearls and a classic fresh crimson rose.",
    price: 499,
    imageUrl: "/images/cakes/cake-classic-rose-cream.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-birthday",
      name: "Birthday Cakes",
      slug: "birthday-cakes",
    },
  },
  {
    id: "cake-three-tier-love",
    name: "Three-Tier Floral Anniversary Centerpiece",
    slug: "three-tier-floral-anniversary-centerpiece",
    description:
      "Grand three-tier celebration cake customized with silver leaf, piped borders, and statement floral topper.",
    price: 849,
    imageUrl: "/images/cakes/cake-three-tier-love.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-wedding",
      name: "Wedding Cakes",
      slug: "wedding-cakes",
    },
  },
  {
    id: "cake-theme",
    name: "Shri Krishna Janmashtami Theme Cake",
    slug: "shri-krishna-janmashtami-theme-cake",
    description:
      "Custom festive theme cake with peacock feather, butter-filled matki detail, and hand-textured waves.",
    price: 749,
    imageUrl:
      process.env.NEXT_PUBLIC_THEME_CAKE_IMAGE_URL ||
      "/images/theme-krishna-cake.jpg",
    isEgglessAvailable: true,
    category: {
      id: "cat-theme",
      name: "Theme Cakes",
      slug: "theme-cakes",
    },
  },
];

const HERO_CAKE_SLIDES = [
  {
    src: "/images/cakes/cake-25th-red-drip-tier.jpg",
    title: "Royal 25th Anniversary Red Drip Tier",
    category: "Wedding & Anniversary",
  },
  {
    src: "/images/cakes/cake-butterfly-birthday.jpg",
    title: "Butterfly Pastel Birthday Cake",
    category: "Birthday Cakes",
  },
  {
    src: "/images/theme-krishna-cake.jpg",
    title: "Shri Krishna Janmashtami Theme Cake",
    category: "Theme Cakes",
  },
  {
    src: "/images/cakes/cake-floral-rosette.jpg",
    title: "Ombre Buttercream Rose Bouquet",
    category: "Custom Floral",
  },
  {
    src: "/images/cakes/cake-cricket-virat.jpg",
    title: "Cricket Champion Photo & Theme Cake",
    category: "Photo & Theme",
  },
  {
    src: "/images/cakes/cake-three-tier-love.jpg",
    title: "Three-Tier Floral Anniversary Centerpiece",
    category: "Wedding Cakes",
  },
  {
    src: "/images/cakes/cake-red-velvet-birthday.jpg",
    title: "Classic Red Velvet Birthday Cake",
    category: "Birthday Cakes",
  },
  {
    src: "/images/cakes/cake-classic-rose-cream.jpg",
    title: "Minimalist Fresh Cream & Rose Cake",
    category: "Signature Fresh Cream",
  },
];

async function getStorefrontData() {
  try {
    const [categories, cakes] = await Promise.all([
      prisma.category.findMany({
        orderBy: { displayOrder: "asc" },
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          imageUrl: true,
        },
      }),
      prisma.cake.findMany({
        where: { isAvailable: true },
        orderBy: { createdAt: "desc" },
        include: {
          category: {
            select: { id: true, name: true, slug: true },
          },
        },
      }),
    ]);

    return {
      categories: categories.length > 0 ? categories : FALLBACK_CATEGORIES,
      cakes: cakes.length > 0 ? cakes : FALLBACK_CAKES,
    };
  } catch {
    return {
      categories: FALLBACK_CATEGORIES,
      cakes: FALLBACK_CAKES,
    };
  }
}

export default async function HomePage() {
  const { categories, cakes } = await getStorefrontData();
  const chefImageUrl =
    process.env.NEXT_PUBLIC_CHEF_IMAGE_URL || "/images/chef-pushkar.jpg";

  return (
    <StorefrontPage
      categories={categories}
      cakes={cakes}
      heroSlides={HERO_CAKE_SLIDES}
      chefImageUrl={chefImageUrl}
    />
  );
}
