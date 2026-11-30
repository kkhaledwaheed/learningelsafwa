import Login from '@/components/Login';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '@/context/AuthContext';
import { Navigate } from 'react-router-dom';

const LoginPage = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  // If already logged in, redirect to home
  if (user) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen gradient-dark flex items-center justify-center p-4">
      <Helmet>
        <title>تسجيل الدخول - مكتبة التدريبات السياحية</title>
      </Helmet>
      <Login />
    </div>
  );
};

export default LoginPage;
