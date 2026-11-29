export type PageRoute =
  | 'home'
  | 'explore-food'
  | 'meal-subscriptions'
  | 'our-home-chefs'
  | 'food-safety'
  | 'become-a-home-chef';

export type SpiceLevel = 'Mild' | 'Home Spiced' | 'Jhal (Hot)';
export type MealSlot = 'Lunch' | 'Dinner' | 'All Day';
export type MealFormat =
  | 'Thali Combo'
  | 'Student Mess Box'
  | 'Single Bowl Curry'
  | 'Family Tiffin';

export interface Dish {
  id: string;
  title: string;
  bengaliTitle: string;
  description: string;
  portion: string;
  ingredients: string;
  price: number;
  category:
    | 'Student Budget'
    | 'Bengali Fish'
    | 'Chicken & Beef'
    | 'Bhorta & Shak'
    | 'Vegetarian & Dal'
    | 'Weekend Feast';
  mealFormat: MealFormat;
  mealSlot: MealSlot;
  spiceLevel: SpiceLevel;
  chefId: string;
  chefName: string;
  chefInitial: string;
  neighborhood: string;
  distance: string;
  rating: number;
  reviewCount: number;
  cutoffLabel: string;
  kicker: string;
  image?: string;
  illustrationVariant?: 'chicken-jhol' | 'dhedosh-dal' | 'gorur-bhuna' | 'khichuri' | 'kacchi' | 'shobji';
  standards: {
    mustardOil: boolean;
    noMsg: boolean;
    diabeticFriendly: boolean;
    halal: boolean;
  };
  deliveryMinutes: number;
  hygieneScore: number;
  featuredOnHome?: boolean;
}

export interface HomeChef {
  id: string;
  name: string;
  neighborhood: string;
  block: string;
  tagline: string;
  bio: string;
  specialties: string[];
  waterAudit: string;
  cleanScore: string;
  oilStandard: string;
  mealsServed: string;
  mealsLeftToday: number;
  rating: number;
  reviews: number;
  initial: string;
  image?: string;
  accentBg: string;
}

export interface StudentCombo {
  id: string;
  tag: string;
  title: string;
  description: string;
  price: number;
  metaLabel: string;
  dishId: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  monthlyPrice: number;
  weeklyPrice: number;
  perMealText: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
  icon: 'school' | 'work' | 'all_inclusive' | 'event_repeat';
}

export const GENERATED_IMAGES = {
  heroThali: '/src/assets/images/hero_bengali_thali_1795918009412.jpg',
  ruiKalia: '/src/assets/images/dish_rui_kalia_1795918010007.jpg',
  bhortaPlatter: '/src/assets/images/dish_bhorta_platter_1795918010658.jpg',
  morogPolao: '/src/assets/images/dish_morog_polao_1795918011476.jpg',
  dimBhuna: '/src/assets/images/dish_dim_bhuna_1795918012055.jpg',
  chefMother: '/src/assets/images/chef_bengali_mother_1795918013606.jpg',
};

export const DHAKA_NEIGHBORHOODS = [
  'Bashundhara R/A (Blocks A-I)',
  'Bashundhara R/A (Block F-L)',
  'Kuril Chowrasta',
  'Baridhara DOHS',
  'Mirpur DOHS & Sec 10',
  'Dhanmondi (Road 27/32)',
  'Uttara (Sectors 1-14)',
  'Banani & Gulshan',
  'Rampura & Banasree',
];

export const HOME_CHEFS: HomeChef[] = [
  {
    id: 'nasreen',
    name: 'Nasreen Sultana',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    block: 'Block D, Bashundhara R/A',
    tagline: 'Verified Home Kitchen · Sylheti & River Fish Specialist',
    bio: 'Famous for Sylheti Satkora Beef & authentic Padma River Macher Jhol. Her monthly earnings fully sponsor her daughter’s higher secondary tuition fees.',
    specialties: ['Rui Macher Kalia', 'Shorshe Ilish', 'Satkora Beef Bhuna'],
    waterAudit: '100% RO Filtered',
    cleanScore: '99.4% Verified',
    oilStandard: 'Pure Mustard Oil',
    mealsServed: '4,280+ Tiffins',
    mealsLeftToday: 18,
    rating: 4.9,
    reviews: 180,
    initial: 'N',
    image: GENERATED_IMAGES.chefMother,
    accentBg: 'bg-secondary-fixed text-primary',
  },
  {
    id: 'fatema',
    name: 'Fatema Zohra',
    neighborhood: 'Bashundhara R/A (Block F-L)',
    block: 'Block F, Bashundhara R/A',
    tagline: 'Mother of 2 NSU Students · Old Dhaka Culinary Craft',
    bio: 'Master of the iconic 5-Item Bhorta Platter & celebratory Old Dhaka style Morog Polao. Her hygiene standards match a culinary studio with home warmth.',
    specialties: ['Deshi Ghee Morog Polao', 'Old Dhaka Tehari', '7-Item Bhorta'],
    waterAudit: 'Boiled + UV Safe',
    cleanScore: '98.8% Verified',
    oilStandard: 'Pure Mustard & Ghee',
    mealsServed: '5,820+ Tiffins',
    mealsLeftToday: 12,
    rating: 4.95,
    reviews: 210,
    initial: 'F',
    accentBg: 'bg-primary-fixed text-primary',
  },
  {
    id: 'rokeya',
    name: 'Rokeya Begum',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    block: 'Block B, Bashundhara R/A',
    tagline: 'Low-Sodium & Diabetic Nutrition Specialist',
    bio: 'Specializes in diabetic-friendly low-oil steam meals, stewed papaya with mola mach, and organic red unpolished rice thalis for seniors and fitness seekers.',
    specialties: ['Lal Chaal Thali', 'Dhedosh & Moong Dal', 'Steamed Shobji'],
    waterAudit: '100% RO Filtered',
    cleanScore: '100% Audited',
    oilStandard: '< 1.5 tsp per meal',
    mealsServed: '3,490+ Tiffins',
    mealsLeftToday: 6,
    rating: 5.0,
    reviews: 142,
    initial: 'R',
    accentBg: 'bg-tertiary-fixed text-tertiary',
  },
  {
    id: 'shireen',
    name: 'Shireen Akhtar',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    block: 'Block I, Near NSU',
    tagline: 'Student Mess Favorite · Under-৳99 Comfort Meals',
    bio: 'Feeds over 45 NSU and IUB students daily with generous portions of Double Dim Bhuna, Patla Moong Dal, and hot Miniket rice cooked fresh twice a day.',
    specialties: ['Double Dim Bhuna', 'Dhedosh + Macher Matha Dal', 'Bhoger Khichuri'],
    waterAudit: 'Boiled + RO Filtered',
    cleanScore: '99.1% Verified',
    oilStandard: 'Fresh Mustard Oil',
    mealsServed: '6,150+ Tiffins',
    mealsLeftToday: 14,
    rating: 4.88,
    reviews: 430,
    initial: 'S',
    accentBg: 'bg-tertiary-fixed text-tertiary',
  },
  {
    id: 'afroza',
    name: "Afroza Begum's Hearth",
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    block: 'Block C, Bashundhara R/A',
    tagline: 'Shil-Pata Mashed Bhortas & Slow-Dum Curries',
    bio: 'Known across Bashundhara Block C for authentic stone-ground shil-pata bhortas and tender slow-cooked Gorur Mangsho Bhuna with handmade whole-wheat ruti.',
    specialties: ['5-Bhorta Feast Platter', 'Gorur Bhuna + 4 Ruti', 'Shorshe Pabda'],
    waterAudit: '100% RO Filtered',
    cleanScore: '99.2% Verified',
    oilStandard: 'Cold-Pressed Mustard',
    mealsServed: '4,910+ Tiffins',
    mealsLeftToday: 9,
    rating: 4.9,
    reviews: 312,
    initial: 'A',
    accentBg: 'bg-secondary-fixed text-secondary',
  },
  {
    id: 'monowara',
    name: 'Monowara Mess Kitchen',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    block: 'Block D, Bashundhara R/A',
    tagline: 'Daily Bachelor Mess & Pocket-Friendly Specialist',
    bio: 'Reliable lunch and dinner tiffins built for Dhaka bachelors and university mess houses. Consistent spice balance and zero artificial tasting salts.',
    specialties: ['Deshi Dim Bhuna Thali', 'Deshi Murgir Patla Jhol', 'Pangash Curry'],
    waterAudit: 'Multi-Stage Filter',
    cleanScore: '98.5% Verified',
    oilStandard: 'Zero Reused Oil',
    mealsServed: '5,120+ Tiffins',
    mealsLeftToday: 22,
    rating: 4.85,
    reviews: 245,
    initial: 'M',
    accentBg: 'bg-primary-fixed text-primary',
  },
];

export const DISHES: Dish[] = [
  {
    id: 'rui-kalia-thali',
    title: 'Goddess Rui Macher Kalia & Dal',
    bengaliTitle: 'রুই মাছের কালিয়া ও গরম ভাত',
    description:
      'Fresh Padma Rui fish cut, light brown onion gravy, aromatic gorom moshla, steaming Atash rice & lebu.',
    portion: '1 Large Padma Rui Cut (150g) + Atash Rice + Dal',
    ingredients: 'Padma Rui fish, onion-yogurt gravy, pure mustard oil, garam masala, fresh coriander.',
    price: 140,
    category: 'Bengali Fish',
    mealFormat: 'Thali Combo',
    mealSlot: 'Lunch',
    spiceLevel: 'Home Spiced',
    chefId: 'nasreen',
    chefName: 'Nasreen Sultana',
    chefInitial: 'N',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '350m away',
    rating: 4.9,
    reviewCount: 84,
    cutoffLabel: 'Order by 11:45 AM · Batch #2',
    kicker: 'Certified Home · Hot Batch #2',
    image: GENERATED_IMAGES.ruiKalia,
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 25,
    hygieneScore: 99.4,
    featuredOnHome: true,
  },
  {
    id: '5-bhorta-thali',
    title: '5-Item Pure Mustard Bhorta Thali',
    bengaliTitle: 'ঐতিহ্যবাহী ৫ পদের ভর্তা ও ডাল ভাত',
    description:
      'Alu, Begun, Kalijira, Chingri & Tomato mash with red dried chili, unlimited Tok Dal, and miniket bhat.',
    portion: '5 Shil-Pata Bhortas + Miniket Rice + Tok Dal',
    ingredients: 'Shil-pata mashed alu, roasted begun, chingri, kalojira, pure mustard oil, roasted chili.',
    price: 110,
    category: 'Bhorta & Shak',
    mealFormat: 'Thali Combo',
    mealSlot: 'All Day',
    spiceLevel: 'Jhal (Hot)',
    chefId: 'afroza',
    chefName: "Afroza Begum's Hearth",
    chefInitial: 'A',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '400m away',
    rating: 5.0,
    reviewCount: 132,
    cutoffLabel: 'Freshly mashed at 12:00 PM',
    kicker: "Maa's Special · Block C",
    image: GENERATED_IMAGES.bhortaPlatter,
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 25,
    hygieneScore: 99.2,
    featuredOnHome: true,
  },
  {
    id: 'morog-polao',
    title: 'Deshi Ghee Morog Polao & Dim',
    bengaliTitle: 'দেশি ঘি মোরগ পোলাও ও ডিম',
    description:
      'Chinigura rice, quarter desi chicken marinated in homemade sour yogurt, golden beresta and spicy egg.',
    portion: 'Chinigura Polao + Chicken Quarter + Boiled Egg + Borhani Salad',
    ingredients: 'Aromatic Chinigura rice, deshi ghee, sour yogurt marinade, crispy beresta, whole spices.',
    price: 180,
    category: 'Weekend Feast',
    mealFormat: 'Thali Combo',
    mealSlot: 'Lunch',
    spiceLevel: 'Home Spiced',
    chefId: 'fatema',
    chefName: 'Fatema Zohra',
    chefInitial: 'F',
    neighborhood: 'Bashundhara R/A (Block F-L)',
    distance: '550m away',
    rating: 4.95,
    reviewCount: 210,
    cutoffLabel: 'Friday & Daily Festive Batch',
    kicker: 'Friday Favorite · Block F',
    image: GENERATED_IMAGES.morogPolao,
    standards: {
      mustardOil: false,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 30,
    hygieneScore: 98.8,
    featuredOnHome: true,
  },
  {
    id: 'double-dim-bhuna',
    title: 'Shada Bhat + Double Dim Bhuna',
    bengaliTitle: 'দেশি ডিম ভুনা ও মসুর ডাল থালি',
    description:
      '2 Farm Fresh Eggs Bhuna, unlimited Patla Moong Dal, Alu Bhorta, crispy Morich fried in mustard oil.',
    portion: '2 Farm Eggs + 350g Steamed Rice + Masoor Dal + Alu Bhorta',
    ingredients: 'Farm fresh eggs, caramelized deshi onion bhuna, mustard oil, jeera, green chilies.',
    price: 95,
    category: 'Student Budget',
    mealFormat: 'Student Mess Box',
    mealSlot: 'All Day',
    spiceLevel: 'Home Spiced',
    chefId: 'shireen',
    chefName: 'Shireen Akhtar',
    chefInitial: 'S',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '300m away',
    rating: 4.88,
    reviewCount: 430,
    cutoffLabel: 'Order by 11:45 AM for Lunch',
    kicker: 'Under ৳99 · Near NSU',
    image: GENERATED_IMAGES.dimBhuna,
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 20,
    hygieneScore: 99.1,
    featuredOnHome: true,
  },
  {
    id: 'shorshe-ilish-rice',
    title: 'Authentic Shorshe Ilish Rice',
    bengaliTitle: 'খাঁটি সরিষা ইলিশ ও গরম ভাত',
    description:
      'Prime cut of Padma River Hilsa fish stewed gently in pungent yellow-black mustard gravy with green chilies.',
    portion: '1 Large Padma Hilsa Cut (140g) + Miniket Rice',
    ingredients: 'Padma Ilish, freshly ground yellow & black mustard, pure mustard oil, slit green chilies.',
    price: 240,
    category: 'Bengali Fish',
    mealFormat: 'Thali Combo',
    mealSlot: 'Lunch',
    spiceLevel: 'Jhal (Hot)',
    chefId: 'nasreen',
    chefName: 'Nasreen Sultana',
    chefInitial: 'N',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '600m away',
    rating: 5.0,
    reviewCount: 96,
    cutoffLabel: 'Order by 11:30 AM (15 plates left)',
    kicker: 'Fresh River Hilsa',
    image: GENERATED_IMAGES.heroThali,
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 30,
    hygieneScore: 99.4,
  },
  {
    id: 'deshi-dim-mess',
    title: 'Mess Starter Dim Bhuna Box',
    bengaliTitle: 'ছাত্র মেস স্পেশাল ডিম ভুনা বক্স',
    description:
      'Unbeatable comfort staple: boiled rice, seared egg in caramelized onion sauce, garlic dal, and alu bhorta.',
    portion: '1 Boiled Egg Bhuna + 350g Rice + Patla Dal + Alu Bhorta',
    ingredients: 'Fresh egg, red onion gravy, garlic tempered lentil dal, mustard oil alu bhorta.',
    price: 85,
    category: 'Student Budget',
    mealFormat: 'Student Mess Box',
    mealSlot: 'All Day',
    spiceLevel: 'Home Spiced',
    chefId: 'monowara',
    chefName: 'Monowara Mess Kitchen',
    chefInitial: 'M',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '300m away',
    rating: 4.9,
    reviewCount: 184,
    cutoffLabel: 'Ready in 15 mins · Mess Saver',
    kicker: 'Student Budget Choice',
    image: GENERATED_IMAGES.dimBhuna,
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 18,
    hygieneScore: 98.5,
  },
  {
    id: 'deshi-murgir-jhol',
    title: 'Deshi Murgir Patla Jhol',
    bengaliTitle: 'আলু দিয়ে দেশি মুরগির পাতলা ঝোল',
    description:
      'Country chicken curry with soft potato chunks in aromatic light spiced broth cooked with ginger, cumin & cinnamon.',
    portion: '3 Deshi Chicken Pieces + Potato + Steamed Miniket Rice',
    ingredients: 'Halal deshi chicken, new potatoes, ginger paste, roasted cumin, whole cardamom & bay leaf.',
    price: 150,
    category: 'Chicken & Beef',
    mealFormat: 'Thali Combo',
    mealSlot: 'Dinner',
    spiceLevel: 'Home Spiced',
    chefId: 'monowara',
    chefName: 'Monowara Mess Kitchen',
    chefInitial: 'M',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '450m away',
    rating: 4.85,
    reviewCount: 142,
    cutoffLabel: 'Dinner dispatch 7:30 PM – 9:30 PM',
    kicker: "Maa's Slow Cooked",
    illustrationVariant: 'chicken-jhol',
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: true,
      halal: true,
    },
    deliveryMinutes: 30,
    hygieneScore: 98.5,
  },
  {
    id: 'dhedosh-macher-matha',
    title: 'Dhedosh + Macher Matha Dal',
    bengaliTitle: 'ঢ্যাঁড়শ ভাজি, মাছের মাথার মুগ ডাল ও ভাত',
    description:
      'Crisp sautéed okra bhaji with nigella seeds alongside roasted yellow Moong Dal simmered with spiced Rui fish head.',
    portion: 'Okra Bhaji (150g) + Macher Matha Moong Dal (250ml) + Rice',
    ingredients: 'Tender local okra, roasted moong dal, Rui fish head, cumin tempering, minimal oil.',
    price: 95,
    category: 'Vegetarian & Dal',
    mealFormat: 'Student Mess Box',
    mealSlot: 'Lunch',
    spiceLevel: 'Mild',
    chefId: 'rokeya',
    chefName: 'Rokeya Begum',
    chefInitial: 'R',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '500m away',
    rating: 4.9,
    reviewCount: 89,
    cutoffLabel: 'Order by 12:15 PM for Lunch',
    kicker: 'Low-Oil & Healthy',
    illustrationVariant: 'dhedosh-dal',
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: true,
      halal: true,
    },
    deliveryMinutes: 25,
    hygieneScore: 100,
  },
  {
    id: 'gorur-bhuna-ruti',
    title: 'Gorur Bhuna + 4 Hand-made Ruti',
    bengaliTitle: 'গরুর মাংস ভুনা ও হাতে তৈরি পাতলা রুটি',
    description:
      'Slow roasted spiced halal beef chunks with deep caramelized onion gravy and whole garlic, served with 4 warm puffed whole-wheat rutis.',
    portion: '4 Tender Beef Cuts (200g) + 4 Fresh Hand-made Ruti',
    ingredients: 'Halal boneless beef, Radhuni gorom moshla, mustard oil, whole garlic cloves, whole-wheat atta.',
    price: 190,
    category: 'Chicken & Beef',
    mealFormat: 'Single Bowl Curry',
    mealSlot: 'Dinner',
    spiceLevel: 'Jhal (Hot)',
    chefId: 'afroza',
    chefName: "Afroza Begum's Hearth",
    chefInitial: 'A',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '400m away',
    rating: 4.9,
    reviewCount: 276,
    cutoffLabel: 'Order by 6:30 PM for Dinner',
    kicker: 'Slow-Dum Spiced',
    illustrationVariant: 'gorur-bhuna',
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 35,
    hygieneScore: 99.2,
  },
  {
    id: 'bhoger-khichuri',
    title: 'Bhoger Khichuri + Dim Posto',
    bengaliTitle: 'ভুনা খিচুড়ি, ডিম পোস্ত ও আমের আচার',
    description:
      'Yellow moong dal and Chinigura rice khichuri lightly spiced with cumin & ginger, egg in mild poppy-seed gravy & mango pickle.',
    portion: 'Chinigura Khichuri (400g) + Dim Posto + Aamer Achar',
    ingredients: 'Roasted moong dal, chinigura rice, ginger, poppy seed paste, homemade mango pickle.',
    price: 95,
    category: 'Student Budget',
    mealFormat: 'Student Mess Box',
    mealSlot: 'All Day',
    spiceLevel: 'Mild',
    chefId: 'shireen',
    chefName: 'Shireen Akhtar',
    chefInitial: 'S',
    neighborhood: 'Bashundhara R/A (Blocks A-I)',
    distance: '300m away',
    rating: 4.92,
    reviewCount: 195,
    cutoffLabel: 'Rainy Day Special · Ready in 20 mins',
    kicker: 'Most Loved Under ৳99',
    illustrationVariant: 'khichuri',
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 22,
    hygieneScore: 99.1,
  },
  {
    id: 'lal-chaal-diabetic',
    title: 'Lal Chaal + Mola Mach + Shobji',
    bengaliTitle: 'লাল চালের ভাত, মলা মাছ ও পেঁপে সবজি',
    description:
      'Unpolished Bangladeshi red rice paired with nutrient-rich Mola fish stewed with raw papaya and bitter gourd bhaji.',
    portion: 'Red Rice (300g) + Mola Mach Chorchori + Steamed Shobji',
    ingredients: 'Unpolished lal chaal, fresh mola fish, green papaya, korola, < 1.5 tsp cold-pressed oil.',
    price: 125,
    category: 'Vegetarian & Dal',
    mealFormat: 'Thali Combo',
    mealSlot: 'Lunch',
    spiceLevel: 'Mild',
    chefId: 'rokeya',
    chefName: 'Rokeya Begum',
    chefInitial: 'R',
    neighborhood: 'Mirpur DOHS & Sec 10',
    distance: '420m away',
    rating: 4.98,
    reviewCount: 118,
    cutoffLabel: 'Order by 11:30 AM for Lunch',
    kicker: 'Diabetic & Low-Oil',
    illustrationVariant: 'shobji',
    standards: {
      mustardOil: true,
      noMsg: true,
      diabeticFriendly: true,
      halal: true,
    },
    deliveryMinutes: 28,
    hygieneScore: 100,
  },
  {
    id: 'family-kacchi-tiffin',
    title: 'Family Weekend Tiffin (4 Servings)',
    bengaliTitle: 'ফ্যামিলি টিফিন — খাসির কাচ্চি ও বোরহানি',
    description:
      'Home-style Old Dhaka mutton kacchi biryani slow-cooked in sealed handi with saffron milk, aloo, and mint borhani.',
    portion: '4 Generous Servings in Stainless Steel Tiffin + Borhani',
    ingredients: 'Basmati & Chinigura blend, halal mutton cuts, saffron, ghee, homemade yogurt, mint.',
    price: 340,
    category: 'Weekend Feast',
    mealFormat: 'Family Tiffin',
    mealSlot: 'All Day',
    spiceLevel: 'Home Spiced',
    chefId: 'fatema',
    chefName: 'Fatema Zohra',
    chefInitial: 'F',
    neighborhood: 'Banani & Gulshan',
    distance: '650m away',
    rating: 4.96,
    reviewCount: 164,
    cutoffLabel: 'Pre-order 2 hrs ahead',
    kicker: 'Family Share Pack',
    illustrationVariant: 'kacchi',
    standards: {
      mustardOil: false,
      noMsg: true,
      diabeticFriendly: false,
      halal: true,
    },
    deliveryMinutes: 40,
    hygieneScore: 98.8,
  },
];

export const STUDENT_COMBOS: StudentCombo[] = [
  {
    id: 'combo-starter',
    tag: 'Mess Starter',
    title: 'Shada Bhat + Dim Bhuna + Patla Dal + Alu Bhorta',
    description:
      'The unbeatable comfort staple. Generous serving of boiled rice, farm egg in caramelized onion sauce, tempered garlic dal, and fresh red-chili alu bhorta.',
    price: 85,
    metaLabel: 'Ready in 15 mins',
    dishId: 'deshi-dim-mess',
  },
  {
    id: 'combo-khichuri',
    tag: 'Rainy Day Special',
    title: 'Bhoger Khichuri + Dim Posto + Aamer Achar',
    description:
      'Yellow moong dal and chinigura rice khichuri lightly spiced with cumin & ginger, fried boiled egg in mild poppy-seed gravy, and spicy mango pickle.',
    price: 95,
    metaLabel: 'Most Loved',
    dishId: 'bhoger-khichuri',
  },
  {
    id: 'combo-fish',
    tag: 'Deshi Macher Jhol',
    title: 'Pangash or Rui Fish Meal + Shobji + Bhat',
    description:
      'Light turmeric-cumin fish curry with potatoes, seasonal green vegetable labra (pui shaak or kumro), fragrant rice and lemon slice. Zero synthetic spices.',
    price: 120,
    metaLabel: '100% Halal',
    dishId: 'rui-kalia-thali',
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'student-basic',
    name: 'Student Basic Plan',
    badge: 'Mess Budget Favorite',
    subtitle: 'NSU, IUB, AIUB & Mess residents in Bashundhara Block B, C, D',
    monthlyPrice: 2490,
    weeklyPrice: 680,
    perMealText: '≈ ৳95 per wholesome meal',
    features: [
      '26 Daily Dinners or Lunches',
      'Rice + Rui/Pangas/Dim + Dal + Seasonal Bhaji',
      'Free hostel doorstep delivery',
      'Roll-over exam break days (up to 6 days)',
    ],
    ctaLabel: 'Choose Student Plan',
    icon: 'school',
  },
  {
    id: 'office-lunch',
    name: 'Office Lunch Tiffin',
    badge: 'Desk Delivery',
    subtitle: 'Corporate professionals in Bashundhara, Baridhara & Kuril',
    monthlyPrice: 3200,
    weeklyPrice: 890,
    perMealText: '≈ ৳145 per premium desk box',
    features: [
      '22 Workday Lunches (Sun - Thu)',
      'Chicken 3x, Fish (Katla/Rui) 2x weekly',
      'Fresh cucumber salad & lemon wedge',
      'Guaranteed delivery before 1:00 PM',
    ],
    ctaLabel: 'Select Lunch Plan',
    icon: 'work',
  },
  {
    id: 'full-day-2meal',
    name: 'Full-Day 2-Meal Plan',
    badge: 'Lunch + Dinner',
    subtitle: 'Complete mess relief for busy bachelors & graduate students',
    monthlyPrice: 5800,
    weeklyPrice: 1550,
    perMealText: '52 Complete meals · Stainless dual tiffins',
    features: [
      '52 Meals (Lunch 12:30 PM + Dinner 8:30 PM)',
      'Weekend special Morog Polao or Khichuri',
      'Zero kitchen cooking or mess cook tension',
      'Full flexibility to swap or pause dinner',
    ],
    ctaLabel: 'Subscribe Full-Day',
    highlighted: true,
    icon: 'all_inclusive',
  },
  {
    id: 'weekly-trial',
    name: 'Weekly Trial Tiffin',
    badge: 'No Long Commitment',
    subtitle: 'Try home-cooked taste for 7 continuous days before committing',
    monthlyPrice: 2950,
    weeklyPrice: 850,
    perMealText: '7 lunches or dinners of your choice',
    features: [
      '7 Days Tasting Experience',
      'Sample dishes from 3 certified mothers',
      'Includes eco microwaveable packaging',
      'Convert to monthly with ৳100 cashback',
    ],
    ctaLabel: 'Start 7-Day Trial',
    icon: 'event_repeat',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      '"Living in a bachelor mess in Bashundhara Block D, I suffered from acute gastric troubles eating spicy restaurant food for 6 months. Ghorer Ranna saved my health. Nasreen Aunty\'s Dim Bhuna and Tok Dal reminds me of my mother back home in Bogura."',
    name: 'Tanvir Ahmed',
    role: 'CSE Student, North South University (NSU)',
    initial: 'T',
    avatarBg: 'bg-secondary-fixed text-primary',
  },
  {
    id: 't2',
    quote:
      '"Both my husband and I work 10-hour shifts in IT and corporate banking. Cooking everyday was burning us out. The monthly tiffin pass with low-oil Rui Macher Jhol and Bhorta delivers right at 1:15 PM every weekday without fail."',
    name: 'Nabila Farhin',
    role: 'Lead UI Designer, Banani',
    initial: 'N',
    avatarBg: 'bg-primary-fixed text-primary',
  },
  {
    id: 't3',
    quote:
      '"For ৳85 - ৳95 per meal, this is cheaper than cooking in our mess with maid expenses and gas cylinder hassles. Plus, every meal is prepared with pure mustard oil so I don\'t feel lethargic during afternoon study sessions."',
    name: 'Shahriar Kabir',
    role: 'BBA Student, Independent University (IUB)',
    initial: 'S',
    avatarBg: 'bg-tertiary-fixed text-tertiary',
  },
];

export const HYGIENE_POINTS = [
  {
    title: '100% Filtered RO Water',
    description:
      'All cooking, rice boiling, and vegetable washing uses multi-stage filtered purified water.',
    icon: 'droplets',
  },
  {
    title: 'Pure Mustard & Fresh Oil',
    description:
      'Zero burnt re-used oil. Only pure golden mustard oil and certified fresh soybean oil.',
    icon: 'flame',
  },
  {
    title: 'No Artificial Tasting Salt',
    description:
      'Completely MSG-free, no industrial food dyes, no harmful synthetic meat tenderizers.',
    icon: 'ban',
  },
  {
    title: 'Food-Grade Packaging',
    description:
      'Thermal insulated sealed kraft boxes or stainless-steel returnable tiffins for zero plastic leeching.',
    icon: 'package',
  },
  {
    title: 'Double Handwash Protocol',
    description:
      'Chefs wear hairnets, clean aprons, and follow strict hand sanitization before food prep.',
    icon: 'sparkles',
  },
  {
    title: 'Daily Bazaar Fresh',
    description:
      'Fish and vegetables procured fresh every morning from local raw markets (Kacha Bazaar).',
    icon: 'check',
  },
];

export const SUBSCRIPTION_FAQS = [
  {
    q: 'What happens if I go home to my village for holidays or mid-term breaks?',
    a: 'You have full freedom! Simply click the "Pause" button on your subscriber dashboard or send a WhatsApp message 6 hours before meal prep time. All paused meal days remain credited in your account and automatically roll over to next month\'s billing.',
  },
  {
    q: 'How are meals delivered to university dorms and student messes?',
    a: 'Our neighborhood runners deliver to designated mess gates or front doors between 12:00 PM - 1:00 PM for lunch, and 8:00 PM - 9:00 PM for dinner. If you have classes at NSU/IUB, you can set your lunch address to the campus pick-up station with 1 click.',
  },
  {
    q: 'Can I customize dishes if I am allergic to prawns or have gastric issues?',
    a: 'Yes! During setup or in your dashboard, activate "Gastro-Friendly" or specify allergies (like shrimp or egg). Our verified home cooks prepare these portions separately with zero harsh chilies and low oil.',
  },
  {
    q: 'What payment methods are supported for student discounts?',
    a: 'We support bKash, Nagad, Upay, Visa, Mastercard, and weekly split Cash-on-Delivery. For university students, use coupon code MAA15 during checkout to activate your 15% concession.',
  },
];
