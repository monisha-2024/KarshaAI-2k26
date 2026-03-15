import React, { useState } from 'react';
import { FaLeaf, FaLock, FaUser, FaArrowRight, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Login = ({ onLogin }) => {
    const [isSignup, setIsSignup] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [district, setDistrict] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate auth/account creation
        setTimeout(() => {
            if (isSignup && !name.trim()) {
                setError('Please enter your full name');
                setLoading(false);
                return;
            }

            onLogin({
                email,
                name: isSignup ? name : (email.split('@')[0]),
                phone: isSignup ? phone : '',
                district: isSignup ? district : '',
                isAdmin: email === 'admin@karsha.ai'
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-transparent relative overflow-hidden px-4">
            {/* Decorative Elements */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-400 rounded-full blur-[120px] opacity-20"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-400 rounded-full blur-[120px] opacity-20"></div>

            <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-700">
                <div className="text-center mb-10">
                    <div className="inline-flex p-5 bg-emerald-600 rounded-3xl shadow-2xl shadow-emerald-200 mb-6 transition-transform hover:scale-110 duration-500">
                        <FaLeaf className="text-white text-4xl" />
                    </div>
                    <h1 className="text-5xl font-black text-emerald-900 tracking-tight mb-3">Karsha AI</h1>
                    <p className="text-emerald-600 font-bold uppercase tracking-[0.3em] text-[10px] opacity-80">Empowering the Future of Farming</p>
                </div>

                <div className="nature-card p-12 backdrop-blur-3xl bg-white/40 border border-white/60 shadow-2xl">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                        {isSignup ? 'Create Account' : 'Welcome Back'}
                    </h2>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {isSignup && (
                            <div className="space-y-2">
                                <label className="text-xs font-black text-emerald-800 uppercase tracking-tighter ml-1">Full Name</label>
                                <div className="relative group">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors" />
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="John Doe"
                                        className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        {isSignup && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-emerald-800 uppercase tracking-tighter ml-1">Phone Number</label>
                                    <div className="relative group">
                                        <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors" />
                                        <input
                                            type="tel"
                                            required
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+91 98765 43210"
                                            className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all font-medium"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-emerald-800 uppercase tracking-tighter ml-1">District/Village</label>
                                    <div className="relative group">
                                        <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors" />
                                        <input
                                            type="text"
                                            required
                                            value={district}
                                            onChange={(e) => setDistrict(e.target.value)}
                                            placeholder="Guntur / Amaravati"
                                            className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all font-medium"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black text-emerald-800 uppercase tracking-tighter ml-1">Email Address</label>
                            <div className="relative group">
                                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@example.com"
                                    className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-emerald-800 uppercase tracking-tighter ml-1">Password</label>
                            <div className="relative group">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all font-medium"
                                />
                            </div>
                        </div>

                        {!isSignup && (
                            <div className="flex items-center justify-between text-xs font-bold text-emerald-700">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 accent-emerald-600 rounded" />
                                    <span>Remember me</span>
                                </label>
                                <button type="button" className="hover:text-emerald-900 transition-colors">Forgot password?</button>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group bg-emerald-600 text-white rounded-2xl py-4 font-black tracking-widest uppercase text-xs hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    {isSignup ? 'Create Account' : 'Connect to Dashboard'}
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-10 text-sm text-emerald-600/80 font-medium">
                        {isSignup ? 'Already have an account?' : 'New to the platform?'}
                        <button
                            type="button"
                            onClick={() => setIsSignup(!isSignup)}
                            className="text-emerald-800 font-bold hover:underline ml-1"
                        >
                            {isSignup ? 'Login here' : 'Create an account'}
                        </button>
                    </p>
                </div>

                <div className="mt-12 text-center text-xs text-emerald-500 font-bold uppercase tracking-tighter opacity-50">
                    © 2026 Karsha AI. Sustainable Tech for Farmers.
                </div>
            </div>
        </div>
    );
};

export default Login;
