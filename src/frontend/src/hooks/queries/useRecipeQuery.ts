import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Recipe } from '@/backend';

export function useRecipeQuery(recipeId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Recipe | null>({
    queryKey: ['recipe', recipeId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getRecipeById(recipeId);
    },
    enabled: !!actor && !isFetching && !!recipeId,
  });
}
