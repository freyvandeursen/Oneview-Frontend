import * as React from 'react';
import { useNavigate } from 'react-router-dom';

import type {
  VisibilityState,
  SortingState,
  ColumnDef,
} from '@tanstack/react-table';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
  getPaginationRowModel,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';

import { DataTableViewOptions } from './data-table-view-options';
import { DataTablePagination } from './data-table-pagination';
import SearchInput from './searchInput.tsx';
import type { Customer } from '@/models/customer.ts';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  height: number;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  height,
}: DataTableProps<TData, TValue>) {
  const navigate = useNavigate();
  const defaultSorting: SortingState = [];

  if (
    columns.some(
      (col) =>
        ('accessorKey' in col && col.accessorKey === 'lastModified') ||
        ('id' in col && col.id === 'lastModified')
    )
  ) {
    defaultSorting.push({ id: 'lastModified', desc: true });
  }

  const [sorting, setSorting] = React.useState<SortingState>(defaultSorting);
  const [globalFilter, setGlobalFilter] = React.useState<any>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      customerId: false, // Hide ID column by default
      deactivationDate: false, // Hide column by default
    });
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    globalFilterFn: 'includesString',
    state: {
      globalFilter,
      sorting,
      columnVisibility,
    },
    onGlobalFilterChange: setGlobalFilter,
  });

  return (
    <Card className="shadow-md">
      <CardContent>
        <div className="space-y-4 items-center">
          <div className="flex items-center pb-1">
            <SearchInput table={table} />
            <DataTableViewOptions table={table} />
          </div>
          <div
            className="overflow-hidden rounded-md border"
            style={{ height: `${height}px` }}
          >
            <Table className="">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && 'selected'}
                      className="cursor-pointer hover:bg-muted"
                      onClick={() => {
                        const customer = row.original as unknown as Customer;
                        if (customer.customerId) {
                          navigate(`/customers/${customer.customerId}`, {
                            state: { customer },
                          });
                        }
                      }}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results.
                    </TableCell>
                  </TableRow>
                )}
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="p-0 border-t"
                  />
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <DataTablePagination table={table} totalRows={data.length} />
        </div>
      </CardContent>
    </Card>
  );
}
