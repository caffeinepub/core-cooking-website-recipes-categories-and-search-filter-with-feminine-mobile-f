import { useParams, Link } from '@tanstack/react-router';
import { useRecipesByCategoryQuery } from '@/hooks/queries/useRecipesQuery';
import { slugToCategory, categoryToLabel } from '@/utils/slug';
import RecipeList from '@/components/design/RecipeList';
import { Skeleton } from '@/components/ui/skeleton';
import ErrorState from '@/components/feedback/ErrorState';
import EmptyState from '@/components/feedback/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage() {
  const { categorySlug } = useParams({ from: '/category/$categorySlug' });
  const category = slugToCategory(categorySlug);
  const categoryLabel = categoryToLabel(category);

  useDocumentTitle(`${categoryLabel} Recipes - Home Cook's Kitchen`);

  const { data: recipes, isLoading, error, refetch } = useRecipesByCategoryQuery(category);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <ErrorState message="We couldn't load these recipes right now" onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        <div className="space-y-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">{categoryLabel}</h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Explore our collection of delicious {categoryLabel.toLowerCase()} recipes
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-xl" />
            ))}
          </div>
        ) : recipes && recipes.length > 0 ? (
          <RecipeList recipes={recipes} />
        ) : (
          <EmptyState
            title="No recipes yet"
            message="We're working on adding more delicious recipes to this category. Check back soon!"
          />
        )}
      </div>
    </div>
  );
}
