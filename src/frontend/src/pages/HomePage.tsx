import { Link } from '@tanstack/react-router';
import { useCategoriesQuery } from '@/hooks/queries/useCategoriesQuery';
import { useRecipesQuery } from '@/hooks/queries/useRecipesQuery';
import { categoryToSlug, categoryToLabel } from '@/utils/slug';
import CategoryTile from '@/components/design/CategoryTile';
import RecipeCard from '@/components/design/RecipeCard';
import { Skeleton } from '@/components/ui/skeleton';
import ErrorState from '@/components/feedback/ErrorState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  useDocumentTitle("Home Cook's Kitchen - Delicious Recipes for Every Meal");

  const { data: categories, isLoading: categoriesLoading, error: categoriesError, refetch: refetchCategories } = useCategoriesQuery();
  const { data: featuredRecipes, isLoading: recipesLoading, error: recipesError, refetch: refetchRecipes } = useRecipesQuery(6, 0);

  if (categoriesError || recipesError) {
    return (
      <div className="container mx-auto px-4 py-12">
        <ErrorState
          message="We couldn't load the page right now"
          onRetry={() => {
            refetchCategories();
            refetchRecipes();
          }}
        />
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[oklch(0.95_0.02_35)] to-[oklch(0.92_0.03_45)] overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Cook with Confidence
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Discover delicious recipes with step-by-step guidance, perfect spice combinations, and helpful tips to make every meal a success.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg" className="text-base">
                  <Link to="/search">
                    Explore Recipes <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/hero-cooking.dim_1600x900.png"
                alt="Beautiful cooking scene with fresh ingredients"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Browse by Category</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find the perfect recipe for any occasion, from quick weeknight dinners to special celebrations.
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 7 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories?.map((category) => (
                <Link
                  key={category}
                  to="/category/$categorySlug"
                  params={{ categorySlug: categoryToSlug(category) }}
                >
                  <CategoryTile category={category} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Recipes</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Start your cooking journey with these popular recipes loved by home cooks everywhere.
              </p>
            </div>

            {recipesLoading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-80 rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredRecipes?.map((recipe) => (
                  <Link key={recipe.id} to="/recipe/$recipeId" params={{ recipeId: recipe.id }}>
                    <RecipeCard recipe={recipe} />
                  </Link>
                ))}
              </div>
            )}

            <div className="text-center pt-4">
              <Button asChild variant="outline" size="lg">
                <Link to="/search">View All Recipes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
