import { useParams, Link } from '@tanstack/react-router';
import { useRecipeQuery } from '@/hooks/queries/useRecipeQuery';
import { Skeleton } from '@/components/ui/skeleton';
import ErrorState from '@/components/feedback/ErrorState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Clock, ChefHat, Flame, ArrowLeft } from 'lucide-react';
import { categoryToLabel } from '@/utils/slug';

export default function RecipeDetailPage() {
  const { recipeId } = useParams({ from: '/recipe/$recipeId' });
  const { data: recipe, isLoading, error, refetch } = useRecipeQuery(recipeId);

  useDocumentTitle(recipe ? `${recipe.title} - Home Cook's Kitchen` : 'Recipe - Home Cook\'s Kitchen');

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <ErrorState message="We couldn't load this recipe right now" onRetry={refetch} />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Skeleton className="h-8 w-32 mb-6" />
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-64 w-full rounded-xl mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mx-auto px-4 py-12">
        <EmptyState
          title="Recipe not found"
          message="We couldn't find the recipe you're looking for. It may have been removed or the link might be incorrect."
        />
      </div>
    );
  }

  const totalTime = Number(recipe.prepTime) + Number(recipe.cookTime);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-8">
        <Button asChild variant="ghost" size="sm">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        {/* Recipe Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{categoryToLabel(recipe.category)}</Badge>
            {recipe.isQuick && <Badge variant="outline">Quick & Easy</Badge>}
            {recipe.isVegetarian && <Badge variant="outline">Vegetarian</Badge>}
            {recipe.isLowSpice && <Badge variant="outline">Low Spice</Badge>}
            {recipe.isDiabeticFriendly && <Badge variant="outline">Diabetic Friendly</Badge>}
            {recipe.isBeginnerFriendly && <Badge variant="outline">Beginner Friendly</Badge>}
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            {recipe.title}
          </h1>

          <div className="flex flex-wrap gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>Prep: {recipe.prepTime} min</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5" />
              <span>Cook: {recipe.cookTime} min</span>
            </div>
            <div className="flex items-center gap-2">
              <ChefHat className="h-5 w-5" />
              <span>Total: {totalTime} min</span>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        {recipe.coverImage && (
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
            <img
              src={recipe.coverImage}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Ingredients */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Ingredients</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[oklch(0.65_0.19_35)] mt-1">•</span>
                  <span>
                    <span className="font-medium">{ingredient.measurement}</span> {ingredient.name}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[oklch(0.65_0.19_35)] text-white flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </span>
                  <p className="flex-1 pt-1">{instruction}</p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* Spice Guidance */}
        <Card className="bg-[oklch(0.97_0.02_35)]">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Flame className="h-6 w-6 text-[oklch(0.65_0.19_35)]" />
              Spice Mixing Guide
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed whitespace-pre-line">{recipe.spiceGuidance}</p>
          </CardContent>
        </Card>

        {/* Cooking Tips */}
        <Card className="bg-[oklch(0.97_0.02_45)]">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <ChefHat className="h-6 w-6 text-[oklch(0.65_0.19_35)]" />
              Cooking Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed whitespace-pre-line">{recipe.cookingTips}</p>
          </CardContent>
        </Card>

        {/* Nutrition Info */}
        {recipe.nutritionInfo && (
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Nutrition Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {recipe.nutritionInfo}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      <p className="text-muted-foreground">{message}</p>
      <Button asChild className="mt-6">
        <Link to="/">Go to Home</Link>
      </Button>
    </div>
  );
}
