import { Card } from '@/components/ui/card';
import { categoryToLabel } from '@/utils/slug';
import type { Category } from '@/backend';
import { UtensilsCrossed, Fish, Beef, Leaf, Cookie, Cake, Soup } from 'lucide-react';

interface CategoryTileProps {
  category: Category;
}

const categoryIcons: Record<Category, React.ReactNode> = {
  rice: <Soup className="h-8 w-8" />,
  meat: <Beef className="h-8 w-8" />,
  fish: <Fish className="h-8 w-8" />,
  vegetarian: <Leaf className="h-8 w-8" />,
  snacks: <Cookie className="h-8 w-8" />,
  desserts: <Cake className="h-8 w-8" />,
  traditionalDishes: <UtensilsCrossed className="h-8 w-8" />,
};

export default function CategoryTile({ category }: CategoryTileProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group hover:scale-105 bg-gradient-to-br from-card to-[oklch(0.97_0.02_35)]">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="text-[oklch(0.65_0.19_35)] group-hover:text-[oklch(0.55_0.22_35)] transition-colors">
          {categoryIcons[category]}
        </div>
        <h3 className="font-semibold text-base group-hover:text-[oklch(0.65_0.19_35)] transition-colors">
          {categoryToLabel(category)}
        </h3>
      </div>
    </Card>
  );
}
