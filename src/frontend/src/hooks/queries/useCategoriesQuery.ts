import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Category } from '@/backend';

export function useCategoriesQuery() {
  const { actor, isFetching } = useActor();

  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
    staleTime: Infinity,
  });
}
