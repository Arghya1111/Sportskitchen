/**
 * Supabase Seed Script
 * Run with: npm run seed
 * Requires SUPABASE_URL and SUPABASE_SERVICE_KEY in server/.env
 */

const dotenv = require('dotenv');
dotenv.config();

const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

const meals = [
  {
    name: 'Power Bowl Supreme',
    description: 'Quinoa, grilled chicken, sweet potato, avocado, and tahini dressing',
    price: 139,
    category: 'post-workout',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 45, carbs: 38, fat: 18, calories: 520, fiber: 8, sugar: 6, sodium: 420 },
    ingredients: [{ name: 'Quinoa', quantity: '100g' }, { name: 'Grilled Chicken', quantity: '150g' }, { name: 'Sweet Potato', quantity: '80g' }, { name: 'Avocado', quantity: '50g' }],
    tags: ['High-Protein', 'Gluten Free', 'Recovery'],
    is_vegan: false, is_vegetarian: false, is_gluten_free: true, is_keto: false, is_dairy_free: true,
    preparation_time: 25, serving_size: '1 bowl (450g)', availability: true,
    rating_average: 4.8, rating_count: 124,
    nutritionist_notes: 'Ideal 30-60 minutes post-workout. High protein supports muscle repair.',
    best_for: ['post-workout', 'muscle-building', 'recovery']
  },
  {
    name: 'Pre-Game Pasta',
    description: 'Whole wheat pasta with lean ground turkey and marinara sauce',
    price: 119,
    category: 'pre-workout',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 35, carbs: 58, fat: 12, calories: 480, fiber: 6, sugar: 8, sodium: 580 },
    ingredients: [{ name: 'Whole Wheat Pasta', quantity: '120g' }, { name: 'Lean Ground Turkey', quantity: '120g' }, { name: 'Marinara Sauce', quantity: '80g' }],
    tags: ['High Carb', 'Energy Boost', 'Whole Grain'],
    is_vegan: false, is_vegetarian: false, is_gluten_free: false, is_keto: false, is_dairy_free: true,
    preparation_time: 20, serving_size: '1 plate (400g)', availability: true,
    rating_average: 4.6, rating_count: 98,
    nutritionist_notes: 'Consume 2-3 hours before training. Complex carbs provide sustained energy.',
    best_for: ['pre-workout', 'endurance', 'carb-loading']
  },
  {
    name: 'Vegan Power Smoothie Bowl',
    description: 'Acai bowl with banana, berries, granola, and plant protein powder',
    price: 104,
    category: 'pre-workout',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 28, carbs: 45, fat: 8, calories: 380, fiber: 7, sugar: 22, sodium: 120 },
    ingredients: [{ name: 'Acai Powder', quantity: '20g' }, { name: 'Banana', quantity: '100g' }, { name: 'Mixed Berries', quantity: '80g' }, { name: 'Plant Protein Powder', quantity: '30g' }],
    tags: ['Vegan', 'Quick Energy', 'Antioxidants'],
    is_vegan: true, is_vegetarian: true, is_gluten_free: false, is_keto: false, is_dairy_free: true,
    preparation_time: 10, serving_size: '1 bowl (380g)', availability: true,
    rating_average: 4.7, rating_count: 87,
    nutritionist_notes: 'Great pre-workout option 1-2 hours before light training sessions.',
    best_for: ['pre-workout', 'light-training', 'vegan-athletes']
  },
  {
    name: 'Plant Protein Plate',
    description: 'Lentils, quinoa, hemp seeds, mixed vegetables, and tahini',
    price: 114,
    category: 'recovery',
    image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 32, carbs: 48, fat: 12, calories: 395, fiber: 12, sugar: 5, sodium: 280 },
    ingredients: [{ name: 'Red Lentils', quantity: '100g' }, { name: 'Quinoa', quantity: '80g' }, { name: 'Hemp Seeds', quantity: '20g' }],
    tags: ['Vegan', 'High-Protein', 'Sustainable'],
    is_vegan: true, is_vegetarian: true, is_gluten_free: true, is_keto: false, is_dairy_free: true,
    preparation_time: 30, serving_size: '1 plate (420g)', availability: true,
    rating_average: 4.5, rating_count: 72,
    nutritionist_notes: 'Complete plant-based protein from the lentil-quinoa combination.',
    best_for: ['recovery', 'vegan-athletes', 'muscle-building']
  },
  {
    name: 'Muscle Builder Wrap',
    description: 'Grilled chicken, black beans, brown rice, and Greek yogurt sauce',
    price: 129,
    category: 'post-workout',
    image: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 48, carbs: 42, fat: 15, calories: 465, fiber: 9, sugar: 4, sodium: 510 },
    ingredients: [{ name: 'Grilled Chicken', quantity: '160g' }, { name: 'Black Beans', quantity: '80g' }, { name: 'Brown Rice', quantity: '90g' }],
    tags: ['High-Protein', 'Muscle Building', 'Balanced'],
    is_vegan: false, is_vegetarian: false, is_gluten_free: false, is_keto: false, is_dairy_free: false,
    preparation_time: 20, serving_size: '1 wrap (480g)', availability: true,
    rating_average: 4.9, rating_count: 156,
    nutritionist_notes: 'Highest protein option — perfect immediately after heavy strength training.',
    best_for: ['post-workout', 'muscle-building', 'strength-training']
  },
  {
    name: 'Keto Salmon Salad',
    description: 'Atlantic salmon, mixed greens, avocado, nuts, and olive oil dressing',
    price: 144,
    category: 'recovery',
    image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 38, carbs: 6, fat: 28, calories: 420, fiber: 4, sugar: 2, sodium: 380 },
    ingredients: [{ name: 'Atlantic Salmon', quantity: '140g' }, { name: 'Mixed Greens', quantity: '100g' }, { name: 'Avocado', quantity: '80g' }],
    tags: ['Keto', 'Recovery', 'Omega-3'],
    is_vegan: false, is_vegetarian: false, is_gluten_free: true, is_keto: true, is_dairy_free: true,
    preparation_time: 15, serving_size: '1 salad (400g)', availability: true,
    rating_average: 4.7, rating_count: 91,
    nutritionist_notes: 'Rich in omega-3 fatty acids for joint recovery and inflammation reduction.',
    best_for: ['recovery', 'keto-athletes', 'joint-health']
  },
  {
    name: 'Overnight Oats Endurance',
    description: 'Rolled oats, chia seeds, almond milk, banana, and honey with whey protein',
    price: 89,
    category: 'pre-workout',
    image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 30, carbs: 52, fat: 9, calories: 400, fiber: 10, sugar: 18, sodium: 150 },
    ingredients: [{ name: 'Rolled Oats', quantity: '80g' }, { name: 'Chia Seeds', quantity: '15g' }, { name: 'Banana', quantity: '80g' }],
    tags: ['High Carb', 'Endurance', 'Slow Release'],
    is_vegan: false, is_vegetarian: true, is_gluten_free: false, is_keto: false, is_dairy_free: false,
    preparation_time: 5, serving_size: '1 jar (430g)', availability: true,
    rating_average: 4.6, rating_count: 63,
    nutritionist_notes: 'Slow-release carbs for sustained energy during long training sessions.',
    best_for: ['pre-workout', 'endurance', 'morning-training']
  },
  {
    name: 'Recovery Chicken Soup',
    description: 'Slow-cooked chicken broth, vegetables, turmeric, and ginger',
    price: 99,
    category: 'recovery',
    image: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=400',
    macros: { protein: 28, carbs: 22, fat: 6, calories: 250, fiber: 5, sugar: 6, sodium: 620 },
    ingredients: [{ name: 'Chicken', quantity: '120g' }, { name: 'Carrots', quantity: '60g' }, { name: 'Turmeric', quantity: '3g' }],
    tags: ['Anti-Inflammatory', 'Recovery', 'Light'],
    is_vegan: false, is_vegetarian: false, is_gluten_free: true, is_keto: false, is_dairy_free: true,
    preparation_time: 40, serving_size: '1 bowl (400ml)', availability: true,
    rating_average: 4.4, rating_count: 55,
    nutritionist_notes: 'Turmeric and ginger reduce post-exercise inflammation.',
    best_for: ['recovery', 'injury-prevention', 'post-game']
  }
];

async function seed() {
  console.log('🌱 Seeding meals to Supabase...\n');

  // Clear existing meals
  const { error: deleteErr } = await supabase.from('meals').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (deleteErr) { console.error('Delete error:', deleteErr.message); process.exit(1); }
  console.log('Cleared existing meals.');

  // Insert new meals
  const { data, error } = await supabase.from('meals').insert(meals).select();
  if (error) { console.error('Insert error:', error.message); process.exit(1); }

  console.log(`\n✅ Seeded ${data.length} meals:\n`);
  data.forEach(m => console.log(`  - ${m.name} (${m.category}) — ₹${m.price}`));
  console.log('\nDone!');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
