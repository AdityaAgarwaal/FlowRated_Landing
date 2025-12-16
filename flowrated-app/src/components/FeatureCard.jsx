import React from 'react';

export default function FeatureCard({ icon, title, desc, variant = 'default' }) {
    const isRed = variant === 'crash';
    const isBlue = variant === 'fix';

    const baseClasses = "p-8 rounded-2xl border transition-all duration-300 group hover:shadow-lg relative overflow-hidden";
    const colorClasses = isRed
        ? "bg-red-50/30 border-red-100 hover:shadow-red-500/10"
        : isBlue
            ? "bg-blue-50/30 border-blue-100 hover:shadow-blue-500/10"
            : "bg-white/5 border-white/5 hover:border-indigo-500/30";

    const iconBgClass = isRed ? "bg-red-50 border-red-100" : isBlue ? "bg-blue-50 border-blue-100" : "bg-indigo-500/10";
    const titleColor = "text-slate-900";
    const descColor = "text-slate-500";

    return (
        <div className={`${baseClasses} ${colorClasses}`}>
            <div className={`w-14 h-14 rounded-xl shadow-sm border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${iconBgClass}`}>
                {icon}
            </div>
            <h3 className={`text-xl font-bold mb-3 ${titleColor}`}>{title}</h3>
            <p className={`leading-relaxed text-sm ${descColor}`}>
                {desc}
            </p>
        </div>
    );
}
