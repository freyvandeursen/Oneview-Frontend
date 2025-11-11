import { Card, CardContent } from '@/components/ui/card';

export function CustomerContext() {
  return (
    <Card className="flex-3 shadow-md">
      <CardContent className="space-y-2">
        <h2 className="text-lg font-medium">Customer Context</h2>
        <p className="text-sm text-muted-foreground">
          Table of customers context entities goes here
        </p>
      </CardContent>
    </Card>
  );
}
