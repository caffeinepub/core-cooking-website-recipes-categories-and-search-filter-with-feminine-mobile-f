import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ChefHat } from 'lucide-react';
import { categoryToLabel } from '@/utils/slug';
import type { Recipe } from '@/backend';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const totalTime = Number(recipe.prepTime) + Number(recipe.cookTime);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col group cursor-pointer">
      {recipe.coverImage && (
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={recipe.coverImage}
            alt={recipe.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <CardHeader className="space-y-2 pb-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="text-xs">
            {categoryToLabel(recipe.category)}
          </Badge>
          {recipe.isQuick && (
            <Badge variant="outline" className="text-xs">
              Quick
            </Badge>
          )}
        </div>
        <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-[oklch(0.65_0.19_35)] transition-colors">
          {recipe.title}
        </h3>
      </CardHeader>
      <CardContent className="pt-0 mt-auto">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{totalTime} min</span>
          </div>
          {recipe.isBeginnerFriendly && (
            <div className="flex items-center gap-1">
              <ChefHat className="h-4 w-4" />
              <span>Easy</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
