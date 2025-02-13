// src/pages/test-auth.tsx
import { useAuth } from '../hooks/useAuth';

const TestAuth = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Test Authentication</h1>
      {user ? (
        <p>Welcome, {user.email}</p>
      ) : (
        <p>You are not logged in.</p>
      )}
    </div>
  );
};

export default TestAuth;