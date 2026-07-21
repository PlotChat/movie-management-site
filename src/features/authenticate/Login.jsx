import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Container } from '../../components/global/Container';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useContext(AuthContext);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      addToast('Please enter both username and password', 'warning');
      return;
    }

    const result = await login(username, password);
    if (result.success) {
      addToast('Successfully logged in!', 'success');
      navigate('/');
    } else {
      addToast(result.message || 'Invalid credentials', 'error');
    }
  };

  return (
    <Container className="flex items-center justify-center min-h-[calc(100vh-16rem)]">
      <div className="w-full max-w-md p-8 bg-white border border-origin-subtle rounded-2xl shadow-sm">
        <h1 className="text-2xl font-bold text-center text-stone-800 mb-6">Login</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <Input
              label="Username"
              type="text"
              placeholder="admin or cinephile99"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              className="w-full"
              inputClasses="bg-white"
            />
          </div>
          
          <div>
            <Input
              type="password"
              label="Password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full"
              inputClasses="bg-white"
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full mt-2 text-base hover:bg-white hover:border-origin hover:text-origin">
            {loading ? 'Logging in...' : 'Sign In'}
          </Button>
        </form>
      </div>
    </Container>
  );
};

export default Login;
