import React from 'react';
import { Clock, MessageSquareOff, Trash2, Zap, Globe, TrendingUp, ArrowRight } from 'lucide-react';
import FeatureCard from './FeatureCard';

export default function DescriptionSection() {

    // Phase 1: The Crash
    const leaks = [
        {
            icon: <Clock className="text-red-500" size={26} />,
            title: "The Speed Leak: 391% Uplift Lost",
            desc: "Companies that respond within 1 minute close 391% more deals. Yet, only 1% of teams achieve this, leaving massive conversion potential on the table because human reps physically cannot respond fast enough.",
            variant: "crash"
        },
        {
            icon: <MessageSquareOff className="text-red-500" size={26} />,
            title: "The Channel Leak: 30% Prospects Abandoned",
            desc: "Relying on single-channel tools leaves 20-30% of your prospects unreached. If you are only emailing, you are missing the critical conversations happening on WhatsApp and LinkedIn.",
            variant: "crash"
        },
        {
            icon: <Trash2 className="text-red-500" size={26} />,
            title: "The Efficiency Leak: 80% Capacity Wasted",
            desc: "Your sales leaders are drowning in administrative work. 80% of SDR capacity is wasted on manual tasks like list building and sequencing, leaving only 20% of their time for actual selling.",
            variant: "crash"
        },
    ];

    // Phase 3: The Fix
    const fixes = [
        {
            icon: <Zap className="text-blue-600" size={26} />,
            title: "From Later to Instantly",
            desc: "Capture the 391% conversion uplift with sub-60-second response times across every channel. Our AI agents pick up immediately, 24/7, ensuring no lead is ever lost to a slow reply.",
            variant: "fix"
        },
        {
            icon: <Globe className="text-blue-600" size={26} />,
            title: "From Siloed to Everywhere",
            desc: "Stop abandoning 30% of your leads. We provide true Unified Omnichannel Orchestration, coordinating Email, LinkedIn, WhatsApp, and Voice calls in one seamless system without missed handoffs.",
            variant: "fix"

        },
        {
            icon: <TrendingUp className="text-blue-600" size={26} />,
            title: "From Burning Cash to Infinite Scale",
            desc: "Deploy instead of hiring. One Flowrated platform replaces the manual workload of 3-5 SDRs with zero onboarding time, giving you back your team's capacity for high-value closing.",
            variant: "fix"
        }
    ];

    return (
        <section className="py-32 bg-white" id="ai-future">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* --- Main Section Header --- */}
                <div className="text-center mb-32">
                    <h2 className="text-7xl md:text-9xl font-black text-slate-900 mb-6 tracking-tighter leading-[0.9]">
                        AI IS THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">FUTURE</span>
                    </h2>
                    <p className="text-2xl font-light text-slate-500 max-w-3xl mx-auto">
                        Beyond Human Limits
                    </p>
                </div>

                {/* --- Phase 1: The Crash --- */}
                <div className="mb-40">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8 leading-tight">
                            Manual Sales Can’t Keep Up. <br />
                            <span className="text-red-600 underline decoration-red-200 decoration-4 underline-offset-4">You Are Losing 391% Revenue.</span>
                        </h2>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
                            The 3 Leaks in Your Funnel
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {leaks.map((item, index) => (
                            <FeatureCard
                                key={index}
                                icon={item.icon}
                                title={item.title}
                                desc={item.desc}
                                variant={item.variant}
                            />
                        ))}
                    </div>
                </div>

                {/* --- Phase 2: The Realization (Banner) --- */}
                <div className="mb-40 relative overflow-hidden rounded-[2.5rem] bg-slate-900 text-white p-16 md:p-32 text-center shadow-2xl shadow-slate-900/20 group">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black z-0 opacity-80 group-hover:scale-105 transition-transform duration-1000"></div>
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>

                    <div className="relative z-10 max-w-5xl mx-auto">
                        <h2 className="text-4xl md:text-7xl font-black mb-12 leading-tight tracking-tight">
                            The Era of Human-Only Outbound is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Over</span>.
                        </h2>
                        <p className="text-2xl text-slate-300 leading-relaxed mb-12 font-light">
                            Scaling outbound with current tools is <span className="text-white font-semibold">broken</span>. Traditional hiring does not work anymore because new reps take 3-6 months to ramp up and often churn within 45 days.
                        </p>
                        <p className="text-3xl font-bold text-white max-w-4xl mx-auto leading-tight">
                            "You do not need more people to solve this problem; <br /> you need <span className="text-blue-400">intelligence</span>."
                        </p>
                    </div>
                </div>

                {/* --- Phase 3: The Advertising (Flowrated) --- */}
                <div className="mb-32">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
                            Flowrated: The Omnichannel Engine <br />
                            <span className="text-blue-600">Built for Revenue</span>
                        </h2>
                        <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
                            Replace manual bottlenecks with AI Agents that <span className="text-slate-900 font-semibold">respond, qualify, and convert instantly.</span>
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {fixes.map((item, index) => (
                            <FeatureCard
                                key={index}
                                icon={item.icon}
                                title={item.title}
                                desc={item.desc}
                                variant={item.variant}
                            />
                        ))}
                    </div>
                </div>

                {/* --- Call To Action --- */}
                <div className="text-center max-w-4xl mx-auto pb-20">
                    <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-12 tracking-tight">
                        The Future is Automated. <br />
                        <span className="text-slate-400">Don't Get Left Behind.</span>
                    </h2>
                    <div className="flex justify-center">
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="group relative inline-flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg py-6 px-12 rounded-full shadow-2xl shadow-slate-900/30 transition-all transform hover:-translate-y-1 hover:scale-105 active:scale-95 overflow-hidden"
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                            <span className="relative flex items-center gap-3">
                                Deploy Your First Agent Now
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
                            </span>
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
