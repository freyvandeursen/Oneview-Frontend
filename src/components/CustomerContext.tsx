import { mockFiles } from '@/models/s3file';
import { DataTable } from './dataTables/data-table';
import { columns } from './dataTables/context-columns';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { useState } from 'react';
import { CustomerLabels } from './CustomerLabels';

export function CustomerContext({
  customerId,
}: {
  customerId: string | undefined;
}) {
  const [loading, _setLoading] = useState(false);
  const [error, _setError] = useState('');

  return (
    <div className="flex-3 flex flex-col gap-2">
      <Card className="flex-1 shadow-md flex items-center justify-center">
        <p className="text-sm text-muted-foreground">What goes here?</p>
        <div className="flex gap-4">
          <CustomerLabels customerId={customerId} />
          <Button variant={'outline'}>Edit Customer</Button>
          <Button variant={'destructive'}>Delete Customer</Button>
        </div>
        <p className="text-sm text-muted-foreground">KPI?</p>
        <p className="text-sm text-muted-foreground">
          Number of context items for this customer: {mockFiles.length}
        </p>
      </Card>
      <div className="mt-2">
        <DataTable
          data={mockFiles}
          columns={columns}
          height={572}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}
