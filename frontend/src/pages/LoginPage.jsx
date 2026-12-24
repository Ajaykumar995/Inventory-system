import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/LoginForm';

export default function LoginPage() {
    const { user } = useAuth();
    if (user)
        return <Navigate to="/" replace/>;
    return (<div className="min-h-screen gradient-mesh flex items-center justify-center relative overflow-hidden">
      {/* Decorative 3D-ish CSS elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"/>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" style={{ transform: 'translate(-50%, -50%) rotateX(60deg)', perspective: '1000px' }}/>
      </div>

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 items-center justify-center text-2xl font-bold text-white shadow-2xl shadow-blue-500/30 mb-4">
            SI
          </div>
          <h1 className="text-3xl font-bold text-white">Smart Inventory</h1>
          <p className="text-slate-400 mt-2">Enterprise Stock Prediction System</p>
        </div>

        <LoginForm />
      </div>
    </div>);
}
