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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleDeleteCustomer(customerId: string) {
    console.log(`Deleteing ${customerId}`);

    async function deleteCustomer(customerId: string) {
      try {
        const date = new Date().toISOString().split('T')[0];
        const res = await api.delete(`customer/${customerId}/${date}`);

        console.log(
          `Deleted customer ${customerId} at ${date} with status ${res.status}`
        );

        setCustomers((prev) => prev.filter((c) => c.customerId !== customerId));
      } catch (err) {
        console.log(`Failed to delete customer. ${err}`);
        alert(`Failed to delete customer with customer id: ${customerId}`);
      }
    }

    deleteCustomer(customerId);
  }

  useEffect(() => {
    const fetchCustomersWithRetry = async (retries = 3, delay = 1000) => {
      setLoading(true);
      setError('');

      for (let i = 0; i < retries; i++) {
        try {
          const res = await api.get('/customer');
          setCustomers(res.data);
          return; // success
        } catch (err: unknown) {
          if (i === retries - 1) {
            // last attempt failed
            if (err instanceof Error) {
              setError(err.message);
            } else {
              setError('Failed to fetch customers after multiple attempts.');
            }
          } else {
            // wait before retrying
            await new Promise((resolve) => setTimeout(resolve, delay * 2 ** i));
          }
        }
      }
      setLoading(false);
    };
    fetchCustomersWithRetry();
  }, [api]);

  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <h1>All Customers</h1>
        <DataTable
          data={customers}
          columns={columns}
          height={532}
          loading={loading}
          error={error}
          onDeleteCustomer={handleDeleteCustomer}
          api={api}
        />
      </CenteredContainer>
    </>
  );
}

export default Customers;
