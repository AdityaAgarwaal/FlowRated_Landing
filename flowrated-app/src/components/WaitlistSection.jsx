import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function WaitlistSection() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) return;
        setStatus('loading');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setEmail('');
        }, 1500);
    };

    return (
        <section className="py-32 bg-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[120px] mix-blend-multiply" />
                <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-[120px] mix-blend-multiply" />
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                    Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Waitlist</span>
                </h2>
                <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
                    Be the first to access our enterprise-grade voice agents. <br />
                    Limited spots available for early access.
                </p>

                {status === 'success' ? (
                    <div className="bg-green-50 border border-green-100 text-green-700 px-6 py-4 rounded-xl inline-flex items-center gap-3 animate-in fade-in zoom-in">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                            <Check size={14} />
                        </div>
                        <span className="font-medium">You've been added to the waitlist!</span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="max-w-md mx-auto relative">
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            className="w-full px-6 py-4 rounded-full bg-white border border-slate-200 shadow-xl shadow-blue-900/5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 placeholder-slate-400 pr-36 transition-all"
                        />
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="absolute right-1.5 top-1.5 bottom-1.5 bg-slate-900 hover:bg-slate-800 text-white px-6 rounded-full font-medium transition-colors flex items-center gap-2 disabled:opacity-70"
                        >
                            {status === 'loading' ? (
                                <span className="animate-pulse">Joining...</span>
                            ) : (
                                <>
                                    Join Now <ArrowRight size={16} />
                                </>
                            )}
                        </button>
                    </form>
                )}

                <p className="text-sm text-slate-400 mt-6">
                    Launch coming in 2025. <span className="text-slate-300 mx-2">|</span> No spam, ever.
                </p>
            </div>
        </section>
    );
}
