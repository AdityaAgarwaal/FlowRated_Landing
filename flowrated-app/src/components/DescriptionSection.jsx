import React from 'react';
import { Zap, Shield, BarChart3, MessageSquare, Clock, Globe } from 'lucide-react';

export default function DescriptionSection() {
    const features = [
        {
            icon: <MessageSquare className="text-blue-500" size={24} />,
            title: "Human-like Conversations",
            desc: "Our AI understands tone, context, and nuance, delivering natural conversations that convert."
        },
        {
            icon: <Zap className="text-blue-500" size={24} />,
            title: "Instant Response",
            desc: "Zero latency. Your AI agent picks up immediately, 24/7, ensuring no lead is ever lost."
        },
        {
            icon: <BarChart3 className="text-blue-500" size={24} />,
            title: "Real-time Analytics",
            desc: "Track every call's outcome, sentiment, and duration in real-time on your dashboard."
        },
        {
            icon: <Globe className="text-blue-500" size={24} />,
            title: "Omnichannel",
            desc: "Seamlessly switch between voice, SMS, and WhatsApp to meet customers where they are."
        },
        {
            icon: <Shield className="text-blue-500" size={24} />,
            title: "Enterprise Security",
            desc: "SOC2 compliant. Your data is encrypted and protected with bank-grade security protocols."
        },
        {
            icon: <Clock className="text-blue-500" size={24} />,
            title: "Rapid Deployment",
            desc: "Go live in minutes. Use our pre-built templates for Sales, Support, and Booking agents."
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                        Why Top Brands Choose <span className="text-blue-600">Flowrated</span>
                    </h2>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                        We combine cutting-edge LLMs with low-latency voice infrastructure to create agents that actually work.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-sm">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
