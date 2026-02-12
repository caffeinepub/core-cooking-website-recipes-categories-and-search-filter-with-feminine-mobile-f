import { Card, CardContent } from '@/components/ui/card';
import { ChefHat } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ 
  title = 'No recipes found', 
  message = 'Try adjusting your search or filters',
  action
}: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="pt-12 pb-12">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="rounded-full bg-muted p-4">
            <ChefHat className="h-10 w-10 text-muted-foreground" />
          </div>
          <div className="space-y-2 max-w-md">
            <h3 className="font-semibold text-xl">{title}</h3>
            <p className="text-muted-foreground">{message}</p>
          </div>
          {action}
        </div>
      </CardContent>
    </Card>
  );
}
