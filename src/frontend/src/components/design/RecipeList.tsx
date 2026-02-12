import { Link } from '@tanstack/react-router';
import RecipeCard from './RecipeCard';
import type { Recipe } from '@/backend';

interface RecipeListProps {
  recipes: Recipe[];
}

export default function RecipeList({ recipes }: RecipeListProps) {
  return (
    <div className="grid sm:grid-cols-2 gap-6">
      {recipes.map((recipe) => (
        <Link key={recipe.id} to="/recipe/$recipeId" params={{ recipeId: recipe.id }}>
          <RecipeCard recipe={recipe} />
        </Link>
      ))}
    </div>
  );
}
