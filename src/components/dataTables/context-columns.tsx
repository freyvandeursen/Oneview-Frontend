import type { ColumnDef } from '@tanstack/react-table';
import styled from 'styled-components';
import { DataTableColumnHeader } from './data-table-column-header';
import { ContextDisplay } from '../ContextDisplay';
import type { AnyContext } from '@/models/context';
import { getContextSearchableValue } from '@/utils/contextHelpers';
import { LabelDisplay } from '../LabelDisplay';
import { useState } from 'react';
import { toast } from 'sonner';

const CellDiv = styled.div`
  text-align: left;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const columns: ColumnDef<AnyContext>[] = [
  // Context name column
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <div className="w-20">
        <DataTableColumnHeader column={column} title="Name" />
      </div>
    ),
    cell: ({ row }) => {
      const type = row.getValue('name') as string | null;
      return (
        <CellDiv>
          {type ? type.charAt(0).toUpperCase() + type.slice(1) : ''}
        </CellDiv>
      );
    },
  },

  // Type column
  {
    accessorKey: 'type',
    header: ({ column }) => (
      <div className="w-20">
        <DataTableColumnHeader column={column} title="Type" />
      </div>
    ),
    cell: ({ row }) => {
      const type = row.getValue('type') as string | null;
      return (
        <CellDiv>
          {type ? type.charAt(0).toUpperCase() + type.slice(1) : ''}
        </CellDiv>
      );
    },
  },

  // Type description column
  {
    accessorKey: 'typeDescription',
    header: ({ column }) => (
      <div className="w-20">
        <DataTableColumnHeader column={column} title="Type Description" />
      </div>
    ),
    cell: ({ row }) => {
      const type = row.getValue('typeDescription') as string | null;
      return (
        <CellDiv>
          {type ? type.charAt(0).toUpperCase() + type.slice(1) : ''}
        </CellDiv>
      );
    },
  },

  // Labels column
  {
    accessorKey: 'labels',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Labels" />
    ),
    cell: ({ row }) => {
      const ctx = row.original;

      const [labels, setLabels] = useState(ctx.labels ?? []);

      return (
        <LabelDisplay
          labels={labels}
          maxWidth={250}
          onUpdateLabel={async (updatedLabel) => {
            const updated = labels.map((l) =>
              l.id === updatedLabel.id ? updatedLabel : l
            );
            setLabels(updated);
            toast.message('Succesfully updated label value');
          }}
        />
      );
    },
  },

  // Context display column, searchable/sortable by name/title
  {
    id: 'context',
    accessorFn: (row) => getContextSearchableValue(row),
    header: ({ column }) => (
      <div className="w-full">
        <DataTableColumnHeader column={column} title="Context" />
      </div>
    ),
    cell: ({ row }) => <ContextDisplay context={row.original} />,
  },

  // CreatedAt column
  {
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <div className="w-20">
        <DataTableColumnHeader column={column} title="Created At" />
      </div>
    ),
    cell: ({ row }) => {
      const lastModified = row.getValue('createdAt') as Date | undefined | null;
      return (
        <div className="text-left truncate">
          {lastModified ? lastModified.toLocaleDateString() : ''}
        </div>
      );
    },
  },

  // Last Modified column
  {
    accessorKey: 'lastModified',
    header: ({ column }) => (
      <div className="w-20">
        <DataTableColumnHeader column={column} title="Last Modified" />
      </div>
    ),
    cell: ({ row }) => {
      const lastModified = row.getValue('lastModified') as
        | Date
        | undefined
        | null;
      return (
        <div className="text-left truncate">
          {lastModified ? lastModified.toLocaleDateString() : ''}
        </div>
      );
    },
  },
];
