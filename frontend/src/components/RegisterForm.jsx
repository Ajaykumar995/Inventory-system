import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function RegisterForm({ className = 'glass rounded-2xl p-8 space-y-4 border border-white/10', showFooterLink = true }) {
    const { register } = useAuth();
    const [form, setForm] = useState({ email: '', username: '', password: '', full_name: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(form);
        }
        catch {
            setError('Registration failed. Email or username may already exist.');
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={className}>
          {error && <p className="text-red-400 text-sm text-center bg-red-500/10 rounded-lg py-2">{error}</p>}
          {['full_name', 'email', 'username'].map((f) => (
            <input
              key={f}
              className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition"
              placeholder={f.replace('_', ' ')}
              value={form[f]}
              onChange={(e) => setForm({ ...form, [f]: e.target.value })}
              required
            />
          ))}
          <input
            className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-white/10 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition"
            type="password"
            placeholder="Password (min 8 chars)"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            minLength={8}
            required
          />
          <button
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-medium hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 transition shadow-lg shadow-cyan-500/25 cursor-pointer"
          >
            {loading ? 'Creating...' : 'Register'}
          </button>
          {showFooterLink && (
            <p className="text-center text-sm text-slate-400">
              Have an account? <Link to="/login" className="text-cyan-400 hover:text-cyan-300">Sign In</Link>
            </p>
          )}
        </form>
    );
}
