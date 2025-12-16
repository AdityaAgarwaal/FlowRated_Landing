import React from 'react';
import logo from '../assets/logo.png';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 bg-white/0 backdrop-blur-sm transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    {/* Logo Area */}
                    <div className="flex items-center gap-2">
                        <img src={logo} alt="Flowrated Logo" className="h-12 w-auto object-contain" />
                    </div>

                    {/* Navigation - Centered/Right */}
                    <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600 bg-white/50 px-8 py-3 rounded-full border border-white/50 shadow-sm backdrop-blur-md">
                        <a href="#" className="hover:text-[#2388FF] transition-colors">Product</a>
                        <a href="#" className="hover:text-[#2388FF] transition-colors">Solutions</a>
                        <a href="#" className="hover:text-[#2388FF] transition-colors">Pricing</a>
                        <a href="#demo" className="hover:text-[#2388FF] transition-colors">Resources</a>
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <button className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-all shadow-lg shadow-slate-900/10">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button (Placeholder) */}
                    <div className="md:hidden">
                        <button className="p-2 text-slate-600">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
