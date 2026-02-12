import { useState, useEffect } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { useRecipeSearchQuery } from '@/hooks/queries/useRecipeSearchQuery';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RecipeList from '@/components/design/RecipeList';
import { Skeleton } from '@/components/ui/skeleton';
import ErrorState from '@/components/feedback/ErrorState';
import EmptyState from '@/components/feedback/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { Search } from 'lucide-react';

export default function SearchPage() {
  useDocumentTitle('Search Recipes - Home Cook\'s Kitchen');

  const navigate = useNavigate();
  const searchParams = useSearch({ from: '/search' }) as { q?: string };
  
  const [keyword, setKeyword] = useState(searchParams.q || '');
  const [lowSpice, setLowSpice] = useState(false);
  const [quick, setQuick] = useState(false);
  const [vegetarian, setVegetarian] = useState(false);
  const [diabeticFriendly, setDiabeticFriendly] = useState(false);
  const [beginnerFriendly, setBeginnerFriendly] = useState(false);

  const { data: recipes, isLoading, error, refetch } = useRecipeSearchQuery(
    keyword,
    lowSpice,
    quick,
    vegetarian,
    diabeticFriendly,
    beginnerFriendly
  );

  useEffect(() => {
    if (searchParams.q) {
      setKeyword(searchParams.q);
    }
  }, [searchParams.q]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate({ to: '/search', search: { q: keyword.trim() } });
    }
  };

  const clearFilters = () => {
    setKeyword('');
    setLowSpice(false);
    setQuick(false);
    setVegetarian(false);
    setDiabeticFriendly(false);
    setBeginnerFriendly(false);
    navigate({ to: '/search' });
  };

  const hasActiveFilters = lowSpice || quick || vegetarian || diabeticFriendly || beginnerFriendly;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <ErrorState message="We couldn't search recipes right now" onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Search Recipes</h1>
          <p className="text-muted-foreground text-lg">
            Find the perfect recipe for your needs with our smart search and filters
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSearch} className="space-y-2">
                  <Label htmlFor="search-input">Keyword</Label>
                  <div className="flex gap-2">
                    <Input
                      id="search-input"
                      type="search"
                      placeholder="Search..."
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                    <Button type="submit" size="icon" variant="secondary">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </form>

                <div className="space-y-4">
                  <h3 className="font-medium text-sm text-muted-foreground">Recipe Type</h3>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="low-spice"
                      checked={lowSpice}
                      onCheckedChange={(checked) => setLowSpice(checked as boolean)}
                    />
                    <Label htmlFor="low-spice" className="cursor-pointer">
                      Low Spice
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="quick"
                      checked={quick}
                      onCheckedChange={(checked) => setQuick(checked as boolean)}
                    />
                    <Label htmlFor="quick" className="cursor-pointer">
                      Quick (Under 30 min)
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vegetarian"
                      checked={vegetarian}
                      onCheckedChange={(checked) => setVegetarian(checked as boolean)}
                    />
                    <Label htmlFor="vegetarian" className="cursor-pointer">
                      Vegetarian
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="diabetic"
                      checked={diabeticFriendly}
                      onCheckedChange={(checked) => setDiabeticFriendly(checked as boolean)}
                    />
                    <Label htmlFor="diabetic" className="cursor-pointer">
                      Diabetic Friendly
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="beginner"
                      checked={beginnerFriendly}
                      onCheckedChange={(checked) => setBeginnerFriendly(checked as boolean)}
                    />
                    <Label htmlFor="beginner" className="cursor-pointer">
                      Beginner Friendly
                    </Label>
                  </div>
                </div>

                {(hasActiveFilters || keyword) && (
                  <Button variant="outline" onClick={clearFilters} className="w-full">
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  {isLoading ? 'Searching...' : `${recipes?.length || 0} recipes found`}
                </h2>
              </div>

              {isLoading ? (
                <div className="grid sm:grid-cols-2 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="h-80 rounded-xl" />
                  ))}
                </div>
              ) : recipes && recipes.length > 0 ? (
                <RecipeList recipes={recipes} />
              ) : (
                <EmptyState
                  title="No recipes found"
                  message="Try adjusting your search or filters to find what you're looking for. We're here to help you discover the perfect recipe!"
                  action={
                    hasActiveFilters || keyword ? (
                      <Button onClick={clearFilters} className="mt-4">
                        Clear Filters
                      </Button>
                    ) : undefined
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
