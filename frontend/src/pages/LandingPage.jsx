import { useState } from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const FEATURES = [
    {
        icon: '🔮',
        title: 'Stock Prediction',
        description: 'Forecast demand trends and get smart reorder suggestions before stockouts occur.',
        accent: 'from-violet-500/20 to-blue-500/20 border-violet-500/20',
    },
    {
        icon: '📦',
        title: 'Real-Time Inventory',
        description: 'Monitor stock levels, batch movements, and complete audit trails in one place.',
        accent: 'from-blue-500/20 to-cyan-500/20 border-blue-500/20',
    },
    {
        icon: '⏰',
        title: 'Expiry Management',
        description: 'Proactive expiry alerts and batch tracking to reduce waste and protect compliance.',
        accent: 'from-amber-500/20 to-orange-500/20 border-amber-500/20',
    },
    {
        icon: '💳',
        title: 'POS & Invoicing',
        description: 'Fast point-of-sale checkout with automatic stock updates and printable invoices.',
        accent: 'from-emerald-500/20 to-cyan-500/20 border-emerald-500/20',
    },
    {
        icon: '🛒',
        title: 'Suppliers & Purchases',
        description: 'Manage supplier relationships, purchase orders, and restock workflows effortlessly.',
        accent: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/20',
    },
    {
        icon: '📥',
        title: 'RBAC & CSV Reports',
        description: '5-tier role-based access control, global search, and instant CSV report exports.',
        accent: 'from-indigo-500/20 to-violet-500/20 border-indigo-500/20',
    },
];

export default function LandingPage() {
    const [authMode, setAuthMode] = useState('login');

    return (
        <div className="min-h-screen gradient-mesh text-slate-100 relative overflow-hidden flex flex-col">
            {/* Ambient background accents matching LoginPage & RegisterPage */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/5 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                <div
                    className="absolute bottom-1/4 right-1/5 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"
                    style={{ animationDelay: '1s' }}
                />
                <div className="absolute top-2/3 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Top Navigation Bar */}
            <header className="relative z-10 border-b border-white/10 glass">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-base font-bold text-white shadow-lg shadow-blue-500/30">
                            SI
                        </div>
                        <div className="min-w-0">
                            <span className="font-bold text-sm sm:text-base text-white block truncate">
                                Smart Inventory &amp; Stock Prediction System
                            </span>
                            <span className="text-[11px] text-slate-400 hidden sm:block">
                                Enterprise Inventory &amp; Demand Forecasting Platform
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <Link
                            to="/login"
                            className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 transition"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/register"
                            className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-500 hover:to-violet-500 transition shadow-lg shadow-blue-500/25"
                        >
                            Register
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Split Layout: Left Auth Panel + Right Hero & Features */}
            <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 flex items-center">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
                    {/* Left-Side Authentication Panel */}
                    <section
                        aria-label="Authentication"
                        className="lg:col-span-5 xl:col-span-4 w-full max-w-md mx-auto lg:max-w-none"
                    >
                        <div className="glass rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl shadow-slate-950/50">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-blue-500/25">
                                    SI
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white leading-tight">
                                        {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                                    </h2>
                                    <p className="text-xs text-slate-400">
                                        {authMode === 'login'
                                            ? 'Sign in to access your dashboard'
                                            : 'First user becomes Admin automatically'}
                                    </p>
                                </div>
                            </div>

                            {/* Login / Register Toggle */}
                            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-white/10 mb-6">
                                <button
                                    type="button"
                                    onClick={() => setAuthMode('login')}
                                    className={`py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                                        authMode === 'login'
                                            ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Login
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setAuthMode('register')}
                                    className={`py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                                        authMode === 'register'
                                            ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                                            : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    Register
                                </button>
                            </div>

                            {/* Existing Login & Register Forms */}
                            {authMode === 'login' ? (
                                <LoginForm className="space-y-4" showFooterLink={false} />
                            ) : (
                                <RegisterForm className="space-y-4" showFooterLink={false} />
                            )}

                            {/* Direct navigation links to existing pages */}
                            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                                <Link
                                    to="/login"
                                    className="text-blue-400 hover:text-blue-300 transition font-medium"
                                >
                                    Go to Login Page →
                                </Link>
                                <Link
                                    to="/register"
                                    className="text-cyan-400 hover:text-cyan-300 transition font-medium"
                                >
                                    Go to Register Page →
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Right-Side Hero, Description, CTA & Features */}
                    <section className="lg:col-span-7 xl:col-span-8 space-y-8">
                        <div className="space-y-5">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-blue-500/30 text-xs font-medium text-blue-300">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Real-Time Inventory, POS &amp; Demand Prediction
                            </div>

                            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-white tracking-tight leading-tight">
                                Smart Inventory &amp;{' '}
                                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                                    Stock Prediction System
                                </span>
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                                An enterprise-grade inventory management platform built for pharmacies,
                                supermarkets, and retail warehouses. Track stock movements, prevent
                                expirations, process POS sales, and forecast future demand with confidence.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Link
                                    to="/register"
                                    className="px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-500 hover:to-violet-500 transition shadow-lg shadow-blue-500/25"
                                >
                                    Get Started Free
                                </Link>
                                <Link
                                    to="/login"
                                    className="px-6 py-3 rounded-xl font-medium glass border border-white/15 text-slate-200 hover:text-white hover:bg-white/10 transition"
                                >
                                    Sign In to Workspace
                                </Link>
                            </div>
                        </div>

                        {/* Key Features Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {FEATURES.map((feature) => (
                                <div
                                    key={feature.title}
                                    className="glass rounded-2xl p-5 border border-white/10 hover:border-white/20 transition group"
                                >
                                    <div
                                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.accent} border flex items-center justify-center text-lg mb-3 group-hover:scale-105 transition`}
                                    >
                                        {feature.icon}
                                    </div>
                                    <h3 className="font-semibold text-white text-sm mb-1.5">
                                        {feature.title}
                                    </h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Subtle Footer */}
            <footer className="relative z-10 border-t border-white/10 py-4 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
                Smart Inventory &amp; Stock Prediction System — FastAPI · React · SQLAlchemy
            </footer>
        </div>
    );
}
