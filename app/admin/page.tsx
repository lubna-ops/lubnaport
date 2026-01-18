'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, ShieldCheck, Loader2, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

import { createClient } from '@/utils/supabase/client';

export default function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const supabase = createClient();
        const { error: authError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (authError) {
            setError(authError.message || 'Access denied. Please check your credentials.');
            setLoading(false);
        } else {
            router.push('/admin/dashboard');
            router.refresh();
        }
    };

    return (
        <div className="min-h-screen bg-engineering-50 font-sans flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            {/* Dynamic Engineering Background */}
            <div className="absolute inset-0 opacity-[0.4] pointer-events-none bg-blueprint-grid animate-[pulse_8s_ease-in-out_infinite]" style={{ backgroundSize: '40px 40px' }} />
            <div className="absolute inset-0 opacity-[0.1] pointer-events-none bg-drafting-grid" style={{ backgroundSize: '100px 100px' }} />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blueprint-500/5 via-transparent to-accent-orange/5 pointer-events-none" />

            {/* Ornamental Technical Lines */}
            <div className="absolute top-10 left-10 w-32 h-32 border-l border-t border-engineering-200 hidden xl:block" />
            <div className="absolute bottom-10 right-10 w-32 h-32 border-r border-b border-engineering-200 hidden xl:block" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-md relative z-10"
            >
                {/* Dimensional Header Line */}
                <div className="absolute -top-10 left-0 w-full h-px bg-engineering-200 hidden sm:block">
                    <div className="absolute top-0 left-0 w-1 h-2 -translate-y-1/2 bg-engineering-400" />
                    <div className="absolute top-0 right-0 w-1 h-2 -translate-y-1/2 bg-engineering-400" />
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 font-mono text-[8px] text-engineering-400 tracking-[0.4em] uppercase">Auth_Sequence_Initialization</div>
                </div>

                <div className="bg-white/80 backdrop-blur-xl border border-engineering-200 shadow-technical overflow-hidden relative group">
                    {/* Top Progress Bar Decoration */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-engineering-100">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="h-full bg-blueprint-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                        />
                    </div>

                    {/* Corner Symbols */}
                    <div className="absolute top-4 right-4 text-engineering-100 pointer-events-none">
                        <ShieldCheck className="w-20 h-20 rotate-12" />
                    </div>

                    <div className="p-8 sm:p-12 relative z-10">
                        <div className="flex flex-col items-center mb-10 text-center">
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: 5 }}
                                className="w-16 h-16 bg-engineering-900 flex items-center justify-center mb-6 shadow-lg shadow-engineering-900/20"
                            >
                                <ShieldCheck className="w-8 h-8 text-blueprint-400" />
                            </motion.div>
                            <h1 className="text-2xl sm:text-3xl font-display font-bold text-engineering-950 mb-2 tracking-tight uppercase leading-none">
                                Admin <span className="text-blueprint-600">Access</span>
                            </h1>
                            <div className="flex items-center gap-2">
                                <div className="h-px w-4 bg-engineering-200" />
                                <p className="text-engineering-500 font-mono text-[9px] font-bold uppercase tracking-[0.25em]">Secure Terminal Protocol</p>
                                <div className="h-px w-4 bg-engineering-200" />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-red-50 border-l-2 border-red-500 text-red-700 p-4 text-[10px] font-bold font-mono mb-8 flex items-center gap-3 animate-shake"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                {error}
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-engineering-400 ml-1">Identity_Auth_Email</label>
                                <div className="relative group/input">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center">
                                        <Mail className="w-4 h-4 text-engineering-300 group-focus-within/input:text-blueprint-500 transition-colors" />
                                        <div className="w-px h-4 bg-engineering-100 ml-3" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full pl-14 pr-4 py-4 bg-engineering-50/30 border border-engineering-200 rounded-none text-engineering-900 placeholder:text-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all font-display font-bold text-sm tracking-tight"
                                        placeholder="admin@portfolio.com"
                                    />
                                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-blueprint-500 group-focus-within/input:w-full transition-all duration-500" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-engineering-400 ml-1">Secure_Auth_Key</label>
                                <div className="relative group/input">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center">
                                        <Lock className="w-4 h-4 text-engineering-300 group-focus-within/input:text-blueprint-500 transition-colors" />
                                        <div className="w-px h-4 bg-engineering-100 ml-3" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="w-full pl-14 pr-12 py-4 bg-engineering-50/30 border border-engineering-200 rounded-none text-engineering-900 placeholder:text-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all font-display font-bold text-sm tracking-tight"
                                        placeholder="••••••••"
                                    />
                                    {password && (
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-engineering-300 hover:text-blueprint-500 transition-colors p-1"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    )}
                                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-blueprint-500 group-focus-within/input:w-full transition-all duration-500" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-14 bg-engineering-950 text-white font-display font-bold uppercase tracking-[0.25em] text-[10px] relative overflow-hidden group active:scale-[0.98] transition-all disabled:opacity-70"
                            >
                                <div className="absolute inset-0 bg-blueprint-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    {loading ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            Initialize Session
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </span>
                            </button>
                        </form>

                        <div className="mt-8 pt-8 border-t border-engineering-100 text-center">
                            <a
                                href="/"
                                className="inline-flex items-center gap-2 text-engineering-400 hover:text-blueprint-600 transition-colors text-[9px] font-mono font-bold uppercase tracking-widest"
                            >
                                <ArrowRight className="w-3 h-3 rotate-180" /> Return to Public Node
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 px-2 flex items-center justify-between text-[8px] sm:text-[9px] font-mono font-bold text-engineering-400 uppercase tracking-[0.3em]">
                    <div className="flex items-center gap-3">
                        <span className="opacity-50">Local_Time:</span>
                        <span className="text-engineering-600">{new Date().toLocaleTimeString([], { hour12: false })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blueprint-500 animate-pulse" />
                        <span className="italic">Ready_for_uplink</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
