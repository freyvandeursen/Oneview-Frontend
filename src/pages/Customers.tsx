import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { DataTable } from '@/components/dataTables/data-table';
import { useEffect, useState } from 'react';
import type { Customer } from '@/models/customer';
import { useApi } from '@/context/ApiContext';
import { columns } from '@/components/dataTables/all-customers-columns';

function Customers() {
  const api = useApi();
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const res = await api.get('/customer');
        setCustomers(res.data);
      } catch (err) {
        console.error('Failed to fetch customers', err);
      }
    }

    fetchCustomers();
  }, []);
  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <h1>All Customers</h1>
        <DataTable data={customers} columns={columns} height={532} />
      </CenteredContainer>
    </>
  );
}

export default Customers;
