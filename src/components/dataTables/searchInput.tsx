import { useState, useEffect } from 'react';
import type { Table } from '@tanstack/react-table';
import { X } from 'lucide-react';
import { Input } from '../ui/input';

type SearchInputProps<TData> = {
  table: Table<TData>;
};

function SearchInput<TData>({ table }: SearchInputProps<TData>) {
  const [value, setValue] = useState(table.getState().globalFilter || '');
  const [debouncedValue, setDebouncedValue] = useState(value);

  // Update debouncedValue after the user stops typing for 250ms
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, 250);

    return () => clearTimeout(timeout);
  }, [value]);

  // Update the table filter when debouncedValue changes
  useEffect(() => {
    table.setGlobalFilter(debouncedValue);
  }, [debouncedValue, table]);

  function clearSearch() {
    setDebouncedValue('');
    setValue('');
  }

  return (
    <div className="relative w-100">
      <Input
        className="w-full pr-7"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search..."
      />
      {value !== '' && (
        <button
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-500 transition-transform duration-50"
          onClick={clearSearch}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default SearchInput;
