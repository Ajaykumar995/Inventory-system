import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import RegisterForm from '../components/RegisterForm';

export default function RegisterPage() {
    const { user } = useAuth();
    if (user)
        return <Navigate to="/" replace/>;
    return (<div className="min-h-screen gradient-mesh flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"/>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse"/>
      </div>

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 items-center justify-center text-2xl font-bold text-white shadow-2xl shadow-cyan-500/30 mb-4">SI</div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-slate-400 mt-2">First user becomes Admin automatically</p>
        </div>

        <RegisterForm />
      </div>
    </div>);
}
