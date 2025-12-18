import React from "react";
import {
  Upload,
  Settings,
  Rocket,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Zap,
  Clock,
} from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: Upload,
      title: "Upload Your Data",
      description:
        "Import your leads, product info, and brand guidelines. Our AI learns everything about your business in minutes — not weeks.",
      color: "from-emerald-500 to-teal-500",
      features: [
        "CSV/PDF/URL import",
        "Auto FAQ generation",
        "Brand voice training",
      ],
      time: "5 min",
    },
    {
      number: "02",
      icon: Settings,
      title: "Configure Your Agent",
      description:
        "Customize conversation flows, connect your CRM, and define outcomes. Our visual builder makes it simple — no coding required.",
      color: "from-cyan-500 to-blue-500",
      features: ["Visual flow builder", "50+ integrations", "Custom scripts"],
      time: "10 min",
    },
    {
      number: "03",
      icon: Rocket,
      title: "Launch Campaigns",
      description:
        "Start engaging leads across all channels instantly. Our AI handles the conversations while you monitor results in real-time.",
      color: "from-blue-500 to-indigo-500",
      features: ["Multi-channel launch", "A/B testing", "Smart scheduling"],
      time: "Instant",
    },
    {
      number: "04",
      icon: BarChart3,
      title: "Optimize & Scale",
      description:
        "Watch your metrics improve in real-time. AI continuously learns from every conversation and optimizes for better conversions.",
      color: "from-violet-500 to-purple-500",
      features: ["Real-time analytics", "Auto-optimization", "Unlimited scale"],
      time: "Ongoing",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-slate-50 section-padding"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-50 -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full blur-3xl opacity-40 translate-y-1/2" />

      {/* Floating elements */}
      <div className="absolute top-32 right-20 w-12 h-12 border-2 border-cyan-200 rounded-xl rotate-12 opacity-40" />
      <div className="absolute bottom-40 left-20 w-8 h-8 border-2 border-emerald-200 rounded-lg -rotate-12 opacity-40" />
      <div className="absolute top-1/2 left-10 w-6 h-6 bg-blue-200 rounded rotate-45 opacity-30" />

      <div className="relative container-custom">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-2 badge-gradient mb-6">
            <Rocket size={16} fill="currentColor" strokeWidth={0} />
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Go Live in{" "}
            <span className="gradient-text-blue">4 Simple Steps</span>
          </h2>
          <p className="text-xl text-slate-600">
            From setup to your first AI-powered conversation in under 15
            minutes. No technical expertise required.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden lg:block absolute top-24 left-1/2 -translate-x-1/2 w-[75%] h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 via-blue-500 to-violet-500 rounded-full opacity-20" />

          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative group">
                {/* Step card */}
                <div className="relative">
                  {/* Hover glow */}
                  <div
                    className={`absolute -inset-2 bg-gradient-to-br ${step.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-15 transition-opacity duration-500`}
                  />

                  <div className="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500">
                    {/* Number badge */}
                    <div
                      className={`absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                    >
                      {step.number}
                    </div>

                    {/* Time badge */}
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-xs text-slate-600 font-medium mb-4">
                      <Clock size={12} />
                      {step.time}
                    </div>

                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      style={{
                        boxShadow: `0 16px 32px -8px ${
                          step.color.includes("emerald")
                            ? "rgba(16,185,129,0.3)"
                            : step.color.includes("cyan")
                            ? "rgba(6,182,212,0.3)"
                            : step.color.includes("blue")
                            ? "rgba(59,130,246,0.3)"
                            : "rgba(139,92,246,0.3)"
                        }`,
                      }}
                    >
                      <step.icon
                        size={28}
                        className="text-white"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Feature tags */}
                    <div className="space-y-2">
                      {step.features.map((feature, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle
                            size={14}
                            className="text-emerald-500 flex-shrink-0"
                            fill="currentColor"
                            strokeWidth={0}
                          />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Arrow connector - desktop only */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-24 -right-4 z-10">
                    <ArrowRight size={24} className="text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-all shadow-lg"
            >
              <Zap size={20} fill="currentColor" strokeWidth={0} />
              Get Started Today
              <ArrowRight size={20} />
            </a>
            <span className="text-slate-500">
              No credit card required • Free trial
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
