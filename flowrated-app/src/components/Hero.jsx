import React, { useState } from 'react';
import { Phone, User, ArrowRight, CheckCircle } from 'lucide-react';

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || "";

export default function Hero() {
    const [formData, setFormData] = useState({ name: '', phone: '' });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.phone) {
            setErrorMessage("Please fill in all fields.");
            return;
        }

        setStatus('loading');
        setErrorMessage('');

        try {
            // Trigger n8n Webhook (which saves to Sheets and triggers Vapi)
            if (N8N_WEBHOOK_URL) {
                // Always use the proxy path. 
                // In Dev: handled by vite.config.js proxy
                // In Prod (Vercel): handled by api/n8n.js serverless function
                const url = '/api/n8n';

                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: formData.name,
                        phone: formData.phone
                    })
                });

                if (!response.ok) {
                    throw new Error(`Webhook failed with status ${response.status}`);
                }
            } else {
                console.warn("n8n URL not set. Simulating API call delay.");
                await new Promise(resolve => setTimeout(resolve, 1500));
            }

            setStatus('success');
            setFormData({ name: '', phone: '' });

        } catch (error) {
            console.error("Error submitting form:", error);
            setErrorMessage("Something went wrong. Please try again.");
            setStatus('error');
        }
    };

    return (
        <div id="demo" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            Live AI Voice Demo
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
                            Experience the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Future of Calling</span>
                        </h1>
                        <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0">
                            Enter your details to receive an instant call from our AI agent.
                            Powered by Vapi, OpenAI, and n8n. No credit card required.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                <CheckCircle size={16} className="text-indigo-500" />
                                <span>Instant Response</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                <CheckCircle size={16} className="text-indigo-500" />
                                <span>Human-like Voice</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                <CheckCircle size={16} className="text-indigo-500" />
                                <span>Real-time Logic</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Card */}
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-30"></div>
                        <div className="relative bg-slate-900 border border-white/10 p-8 rounded-2xl shadow-2xl">
                            <h3 className="text-2xl font-bold mb-2">Get a Call Now</h3>
                            <p className="text-slate-400 mb-6 text-sm">Our AI agent is ready to chat with you.</p>

                            {status === 'success' ? (
                                <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Phone className="animate-pulse" size={32} />
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-2">Calling you now!</h4>
                                    <p className="text-slate-400">Pick up your phone to speak with the AI.</p>
                                    <button
                                        onClick={() => setStatus('idle')}
                                        className="mt-6 text-sm text-indigo-400 hover:text-indigo-300 underline"
                                    >
                                        Reset Form
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-500 transition-colors">
                                                <User size={18} />
                                            </div>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="block w-full pl-10 pr-3 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-500 transition-colors">
                                                <Phone size={18} />
                                            </div>
                                            <input
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="block w-full pl-10 pr-3 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                                                placeholder="+1 555 000 0000"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500 mt-2">Please include country code (e.g., +1 for US).</p>
                                    </div>

                                    {errorMessage && (
                                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                                            {errorMessage}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-lg transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                <span>Connecting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Call Me Now</span>
                                                <ArrowRight size={18} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}

                            {!N8N_WEBHOOK_URL && (
                                <div className="mt-4 p-2 text-xs text-center text-yellow-500/80 bg-yellow-500/10 rounded border border-yellow-500/20">
                                    ⚠ Developer Mode: n8n Webhook URL is not configured.
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
