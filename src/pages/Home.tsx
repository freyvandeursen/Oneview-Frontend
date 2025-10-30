import { useState } from 'react';
import { Button } from '../components/ui/button';
import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { ModeToggle } from '@/components/ui/mode-toggle';

function Home() {
  const [count, setCount] = useState(0);

  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <h1>Vitani Oneview Frontend x2</h1>
        <Button onClick={() => setCount((count) => count + 1)}>
          {count === 0 ? 'Click me!' : 'count is ' + count}
        </Button>
      </CenteredContainer>
    </>
  );
}

export default Home;
