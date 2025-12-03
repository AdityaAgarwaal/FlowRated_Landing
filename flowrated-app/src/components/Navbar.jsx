import React from 'react';
import logo from '../assets/logo.png';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <img src={logo} alt="Flowrated Logo" className="h-8 w-auto" />
                        {/* Optional: Keep text if logo is just an icon, remove if logo includes text */}
                        <span className="font-bold text-xl tracking-tight"><span className="text-indigo-500"></span></span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                        <a href="#demo" className="hover:text-white transition-colors">Live Demo</a>
                        <a href="#script-lab" className="hover:text-white transition-colors">Script Lab ✨</a>
                        <button className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all">
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
