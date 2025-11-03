import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { ModeToggle } from '@/components/ui/mode-toggle';
import NewCustomerForm from '@/components/newCustomerForm';

function NewCustomer() {
  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <NewCustomerForm />
      </CenteredContainer>
    </>
  );
}

export default NewCustomer;
