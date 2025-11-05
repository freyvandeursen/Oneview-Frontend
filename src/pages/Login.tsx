import { ModeToggle } from '@/components/ui/mode-toggle';
import { CenteredContainer, ModeToggleWrapper } from '@/styles/common';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircleIcon } from 'lucide-react';
import { Logo } from '@/components/Logo';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError('');

    if (!username || !password) {
      setError('Enter username and password.');
      return;
    }

    setLoading(true);

    try {
      //udskift med fetches når backenden er der
      await new Promise((res) => setTimeout(res, 1000));

      if (username === 'admin' && password === 'admin') {
        setTimeout(() => navigate('/customers'), 1000);
      } else {
        setError('Invalid username or password.');
        setLoading(false);
      }
    } catch (err) {
      setError('kigger lige på det');
      setLoading(false);
    }
  };

  return (
    <>
      <ModeToggleWrapper>
        <ModeToggle />
      </ModeToggleWrapper>
      <CenteredContainer>
        <Logo size={300} />
        <Input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-64"
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-64"
        />
        <Button variant="outline" onClick={handleLogin} disabled={loading}>
          {loading ? 'Logging in...' : 'log in'}
        </Button>
        <div className="h-16 w-64 mb-3">
          {error && (
            <Alert variant="destructive" className="w-64 absolute">
              <AlertCircleIcon className="h-4 w-4" />
              <AlertTitle>{error}</AlertTitle>
            </Alert>
          )}
        </div>
      </CenteredContainer>
    </>
  );
}
