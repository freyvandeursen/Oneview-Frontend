import * as React from 'react';
import type { Customer } from '../../models/customer.ts';

import { X } from 'lucide-react';

import type { VisibilityState, SortingState } from '@tanstack/react-table';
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
import { columns } from './columns';
import { Input } from '../ui/input.tsx';

export function AllCustomersTable({ data }: { data: Customer[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);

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
    <Card>
      <CardContent>
        <div className="space-y-4">
          <div className="flex">
            <Input
              className="w-100"
              value={globalFilter ?? ''}
              onChange={(e) =>
                table.setGlobalFilter(e.target.value.trimStart())
              }
              placeholder="Search..."
            />
            {globalFilter != '' && (
              <button
                className="translate-x-[-35px] text-gray-600 px-2 py-1 rounded hover:text-gray-500 hover:scale-120 transition-transform duration-50"
                onClick={() => table.setGlobalFilter('')}
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <DataTableViewOptions table={table} />
          </div>
          {/* We can adjust width as we want, but height 133 fits 10 rows exactly, so that table doesnt scale down when we open a page with less than 10 rows */}
          <div className="overflow-hidden rounded-md border h-133">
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
