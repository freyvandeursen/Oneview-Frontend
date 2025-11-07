import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { AllCustomersTable } from '@/components/customersTable/all-customers-table';
import { useEffect, useState } from 'react';
import type { Customer } from '@/models/customer';
import { useApi } from '@/context/ApiContext';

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
        <AllCustomersTable data={customers} />
      </CenteredContainer>
    </>
  );
}

export default Customers;
