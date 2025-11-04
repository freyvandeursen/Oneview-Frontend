import { ModeToggle } from '@/components/ui/mode-toggle';
import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';

export default function Login() {
  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <Logo size={500} />
        <Input type="text" placeholder="Username" className="w-64" />
        <Input type="text" placeholder="Password" className="w-64" />
        <Button variant="outline">Log in</Button>
      </CenteredContainer>
    </>
  );
}
