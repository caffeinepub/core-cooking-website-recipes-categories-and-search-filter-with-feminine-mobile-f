import { Category } from '@/backend';

const categorySlugMap: Record<Category, string> = {
  rice: 'rice',
  meat: 'meat',
  fish: 'fish',
  vegetarian: 'vegetarian',
  snacks: 'snacks',
  desserts: 'desserts',
  traditionalDishes: 'traditional-dishes',
};

const slugToCategoryMap: Record<string, Category> = {
  'rice': Category.rice,
  'meat': Category.meat,
  'fish': Category.fish,
  'vegetarian': Category.vegetarian,
  'snacks': Category.snacks,
  'desserts': Category.desserts,
  'traditional-dishes': Category.traditionalDishes,
};

const categoryLabelMap: Record<Category, string> = {
  rice: 'Rice Dishes',
  meat: 'Meat Dishes',
  fish: 'Fish & Seafood',
  vegetarian: 'Vegetarian',
  snacks: 'Snacks',
  desserts: 'Desserts',
  traditionalDishes: 'Traditional Dishes',
};

export function categoryToSlug(category: Category): string {
  return categorySlugMap[category];
}

export function slugToCategory(slug: string): Category {
  return slugToCategoryMap[slug] || Category.rice;
}

export function categoryToLabel(category: Category): string {
  return categoryLabelMap[category];
}
