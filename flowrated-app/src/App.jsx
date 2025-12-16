import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DescriptionSection from './components/DescriptionSection';
import VideoSection from './components/VideoSection';
import WaitlistSection from './components/WaitlistSection';
import logo from './assets/logo.png';

function App() {
    return (
        <div className="min-h-screen font-sans bg-white selection:bg-blue-500 selection:text-white overflow-x-hidden">

            {/* Navigation */}
            <Navbar />

            {/* Section 1: Hero (Calling) */}
            <Hero />

            {/* Section 2: Description */}
            <DescriptionSection />

            {/* Section 3: Video */}
            <VideoSection />

            {/* Section 4: Waitlist */}
            <WaitlistSection />

            {/* Section 5: Footer */}
            <footer className="bg-slate-50 py-12 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">

                    <img src={logo} alt="Flowrated" className="h-6 opacity-80 hover:opacity-100 transition-opacity mb-8" />

                    <div className="flex gap-8 text-sm font-medium text-slate-500 mb-8">
                        <a href="#" className="hover:text-blue-600 transition-colors">Twitter</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
                    </div>

                    <p className="text-slate-400 text-xs">
                        © 2025 Flowrated AI. All rights reserved.
                    </p>
                </div>
            </footer>

        </div>
    );
}

export default App;
