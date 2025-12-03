import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScriptGenerator from './components/ScriptGenerator';
import FeatureCard from './components/FeatureCard';
import { Zap, Shield, Activity } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* --- NEW SECTION: Gemini Script Generator --- */}
      <ScriptGenerator />

      {/* Feature Grid */}
      <div className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why choose Flowrated?</h2>
            <p className="text-slate-400">The most advanced stack for voice AI agents.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap size={24} />}
              title="Lightning Fast"
              desc="Latency under 500ms ensures conversations feel natural and human."
            />
            <FeatureCard
              icon={<Shield size={24} />}
              title="Secure Data"
              desc="Your contact information is encrypted and stored securely in Firestore."
            />
            <FeatureCard
              icon={<Activity size={24} />}
              title="Real-time Analytics"
              desc="Track call duration, sentiment, and outcomes instantly on the dashboard."
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          <p>© 2024 Flowrated AI. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
