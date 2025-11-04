import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { AllCustomersTable } from '@/components/customersTable/all-customers-table';
import { customers } from '@/models/customer';

function Customers() {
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
