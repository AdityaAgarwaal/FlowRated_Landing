import React, { useState } from 'react';
import { Phone, User, ArrowRight } from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

export default function Hero() {
    const [formData, setFormData] = useState({ name: '', phone: '' });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone) {
            setErrorMessage("Please fill in all fields.");
            return;
        }
        setStatus('loading');
        setErrorMessage('');
        try {
            const url = '/api/call';
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: formData.name, phone: formData.phone })
            });
            if (!response.ok) throw new Error(`Webhook failed with status ${response.status}`);
            setStatus('success');
            setFormData({ name: '', phone: '' });
        } catch (error) {
            console.error("Error submitting form:", error);
            setErrorMessage("Something went wrong. Please try again.");
            setStatus('error');
        }
    };

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-splash-base min-h-[90vh] flex items-center">

            {/* --- Splash Screen Background Layers (Based on CSS) --- */}

            {/* Element (Blue Blob 2) */}
            <div className="absolute w-[750px] h-[500px] left-1/2 -translate-x-1/2 top-[10%] bg-splash-gradient-2 opacity-60 pointer-events-none z-0"></div>

            {/* Element (Main Gradient Blob) */}
            <div className="absolute w-[850px] h-[1100px] left-1/2 -translate-x-1/2 top-[20%] bg-splash-gradient-1 opacity-40 pointer-events-none z-0"></div>

            {/* Texture Overlay */}
            <div className="absolute inset-0 bg-texture-overlay z-0 pointer-events-none opacity-30"></div>

            {/* Pixel/Fade Mask Simulation */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F8FAFC] z-0 pointer-events-none"></div>


            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full">

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 backdrop-blur-sm border border-blue-100 text-blue-600 text-sm font-medium mb-8 shadow-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Live AI Voice Demo
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-slate-900 drop-shadow-sm">
                    Experience the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2388FF] via-[#85b9ff] to-[#4A3AFF] animate-shine">Future of Calling</span>
                </h1>
                <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Enter your details to receive an instant call from our AI agent.
                </p>

                {/* Calling Form Card */}
                <div className="max-w-md mx-auto relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#2388FF] to-[#4A3AFF] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/50">
                        {status === 'success' ? (
                            <div className="text-center py-8 animate-in fade-in zoom-in duration-500">
                                <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100">
                                    <Phone className="animate-vibrate" size={32} />
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Calling you now!</h4>
                                <p className="text-slate-500 mb-6">Pick up your phone to speak with the AI.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline"
                                >
                                    Reset Form
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4 text-left">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                            <User size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="block w-full pl-10 pr-3 py-3 bg-slate-50/50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2388FF] transition-all font-medium"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Phone Number</label>
                                    <div className="relative">
                                        <PhoneInput
                                            international
                                            defaultCountry="US"
                                            value={formData.phone}
                                            onChange={(value) => setFormData({ ...formData, phone: value })}
                                            className="phone-input-container block w-full bg-slate-50/50 border border-slate-200 rounded-lg text-slate-900 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[#2388FF] transition-all font-medium py-3 px-3"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400 mt-1.5">Include country code (e.g. +1)</p>
                                </div>

                                {errorMessage && (
                                    <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center justify-center">
                                        {errorMessage}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#2388FF] to-[#4A3AFF] hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3.5 rounded-lg transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 mt-2"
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
                                <p className="text-center text-xs text-slate-400 mt-4">Free demo. No credit card required.</p>
                            </form>
                        )}
                    </div>
                </div>

            </div>
        </section>
    );
}
