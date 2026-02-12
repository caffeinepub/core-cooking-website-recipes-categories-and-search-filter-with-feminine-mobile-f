import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ChefHat } from 'lucide-react';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCategoriesQuery } from '@/hooks/queries/useCategoriesQuery';
import { categoryToSlug, categoryToLabel } from '@/utils/slug';

export default function HeaderNav() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const { data: categories } = useCategoriesQuery();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchKeyword.trim()) {
      navigate({ to: '/search', search: { q: searchKeyword.trim() } });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-opacity">
            <ChefHat className="h-6 w-6 text-[oklch(0.65_0.19_35)]" />
            <span className="hidden sm:inline">Home Cook's Kitchen</span>
          </Link>

          <div className="flex items-center gap-2 flex-1 max-w-md">
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <Input
                type="search"
                placeholder="Search recipes..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="icon" variant="secondary">
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>

          <nav className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">Categories</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {categories?.map((category) => (
                  <DropdownMenuItem key={category} asChild>
                    <Link
                      to="/category/$categorySlug"
                      params={{ categorySlug: categoryToSlug(category) }}
                      className="cursor-pointer"
                    >
                      {categoryToLabel(category)}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>
      </div>
    </header>
  );
}
