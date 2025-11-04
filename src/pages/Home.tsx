import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { Logo } from '@/components/Logo';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <Logo size={500} />
        <div className="mt-4 flex flex-col gap-4">
          <Button onClick={() => navigate('/newcustomer')}>
            Create New Customer
          </Button>
          <Button onClick={() => navigate('/customers')}>View Customers</Button>
          <Button onClick={() => navigate('/login')}>Login</Button>
        </div>
      </CenteredContainer>
    </>
  );
}

export default Home;
