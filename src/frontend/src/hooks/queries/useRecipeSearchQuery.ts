import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Recipe } from '@/backend';

export function useRecipeSearchQuery(
  keyword: string,
  lowSpice: boolean,
  quick: boolean,
  vegetarian: boolean,
  diabeticFriendly: boolean,
  beginnerFriendly: boolean
) {
  const { actor, isFetching } = useActor();

  return useQuery<Recipe[]>({
    queryKey: ['recipes', 'search', keyword, lowSpice, quick, vegetarian, diabeticFriendly, beginnerFriendly],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchRecipes(
        keyword,
        lowSpice || null,
        quick || null,
        vegetarian || null,
        diabeticFriendly || null,
        beginnerFriendly || null
      );
    },
    enabled: !!actor && !isFetching,
  });
}
