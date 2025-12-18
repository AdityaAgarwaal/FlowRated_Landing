import React from "react";

export default function FeatureCard({ icon, title, desc }) {
  return (
    <div className="card-elevated rounded-2xl p-6 h-full">
      <div className="feature-icon-light mb-5">{icon}</div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
