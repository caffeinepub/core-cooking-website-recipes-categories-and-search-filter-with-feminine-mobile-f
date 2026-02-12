import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Recipe, Category } from '@/backend';

export function useRecipesQuery(limit: number, offset: number) {
  const { actor, isFetching } = useActor();

  return useQuery<Recipe[]>({
    queryKey: ['recipes', limit, offset],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecipes(BigInt(limit), BigInt(offset));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecipesByCategoryQuery(category: Category) {
  const { actor, isFetching } = useActor();

  return useQuery<Recipe[]>({
    queryKey: ['recipes', 'category', category],
    queryFn: async () => {
      if (!actor) return [];
      const allRecipes = await actor.getRecipes(BigInt(100), BigInt(0));
      return allRecipes.filter(recipe => recipe.category === category);
    },
    enabled: !!actor && !isFetching,
  });
}
