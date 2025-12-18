import React from "react";
import {
  AlertCircle,
  Clock,
  MessageSquare,
  TrendingDown,
  Zap,
  Globe,
  Infinity as InfinityIcon,
  ArrowRight,
  CheckCircle,
  Users,
  DollarSign,
  Timer,
} from "lucide-react";

const DescriptionSection = () => {
  const problems = [
    {
      icon: Timer,
      title: "Speed Kills Deals",
      stat: "78%",
      desc: "of buyers purchase from the vendor that responds first. Every minute of delay costs you customers.",
      color: "from-red-500 to-rose-600",
    },
    {
      icon: MessageSquare,
      title: "Channel Chaos",
      stat: "4.3x",
      desc: "more effort to manage fragmented conversations across email, phone, social, and messaging apps.",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: DollarSign,
      title: "Scaling Costs",
      stat: "$4,700",
      desc: "average monthly cost per SDR. Scaling your team linearly drains budget without proportional ROI.",
      color: "from-rose-500 to-pink-600",
    },
  ];

  const solutions = [
    {
      icon: Zap,
      title: "Instant Response",
      desc: "AI agents respond to every lead within 60 seconds, 24/7/365. Never miss another opportunity because someone was on lunch break.",
      features: [
        "Sub-minute response time",
        "24/7 availability",
        "Human-quality conversations",
      ],
      color: "from-emerald-500 to-teal-500",
      stat: { value: "<60s", label: "Response" },
    },
    {
      icon: Globe,
      title: "True Omnichannel",
      desc: "One AI brain, six channels. Engage prospects on voice, email, WhatsApp, LinkedIn, Instagram, and WeChat from a unified platform.",
      features: [
        "6+ channels unified",
        "Consistent brand voice",
        "Cross-channel intelligence",
      ],
      color: "from-cyan-500 to-blue-500",
      stat: { value: "6+", label: "Channels" },
    },
    {
      icon: InfinityIcon,
      title: "Infinite Scale",
      desc: "Handle 10 or 10,000 conversations simultaneously. No hiring delays, no training costs, no turnover headaches.",
      features: ["Unlimited capacity", "Zero wait times", "Consistent quality"],
      color: "from-blue-500 to-indigo-500",
      stat: { value: "∞", label: "Capacity" },
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Problems Section - Dark gradient background */}
      <div className="relative bg-slate-900 section-padding">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(239,68,68,0.1),transparent)]" />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

        {/* Floating shapes */}
        <div className="absolute top-20 right-1/4 w-16 h-16 border border-red-500/20 rounded-xl rotate-12 opacity-40" />
        <div className="absolute bottom-32 left-1/4 w-12 h-12 border border-amber-500/20 rounded-lg -rotate-12 opacity-40" />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')]" />

        <div className="relative container-custom">
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-400 text-sm font-semibold mb-6 border border-red-500/20">
              <AlertCircle size={16} fill="currentColor" strokeWidth={0} />
              The Problem
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Traditional Outbound is{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
                Broken
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              Your competitors are already leveraging AI. Every day without
              automation is ground lost.
            </p>
          </div>

          {/* Problem cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((problem, idx) => (
              <div key={idx} className="group relative">
                <div
                  className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl -z-10"
                  style={{
                    background: `linear-gradient(135deg, ${problem.color
                      .split(" ")[0]
                      .replace("from-", "")}20, transparent)`,
                  }}
                />
                <div className="h-full p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <problem.icon
                      size={24}
                      className="text-white"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  </div>
                  <div
                    className={`text-5xl font-bold bg-gradient-to-r ${problem.color} bg-clip-text text-transparent mb-2`}
                  >
                    {problem.stat}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {problem.title}
                  </h3>
                  <p className="text-slate-400">{problem.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transition banner - Clean dark */}
      <div className="relative bg-slate-900 py-16 overflow-hidden">
        {/* Decorative line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

        <div className="relative container-custom text-center">
          <h3 className="text-2xl md:text-4xl font-bold text-white">
            The Era of Human-Only Outbound is{" "}
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Over
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 100 12"
                fill="none"
              >
                <path
                  d="M2 10C20 2 80 2 98 10"
                  stroke="url(#underline)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="underline"
                    x1="0"
                    y1="0"
                    x2="100"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h3>
          <p className="text-slate-400 mt-4 text-lg">
            Enter the age of AI-powered engagement
          </p>
        </div>
      </div>

      {/* Solutions Section - Clean white */}
      <div className="relative bg-white section-padding">
        <div className="relative container-custom">
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-semibold mb-6 border border-emerald-500/20">
              <CheckCircle size={16} fill="currentColor" strokeWidth={0} />
              The Solution
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Meet Your AI{" "}
              <span className="gradient-text-blue">Sales Team</span>
            </h2>
            <p className="text-xl text-slate-600">
              Flowrated's intelligent agents work alongside your team, handling
              the heavy lifting so you can focus on what matters — closing.
            </p>
          </div>

          {/* Solution cards */}
          <div className="space-y-6">
            {solutions.map((solution, idx) => (
              <div
                key={idx}
                className={`relative rounded-3xl p-8 md:p-10 bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:shadow-xl ${
                  idx % 2 === 1 ? "md:ml-12" : "md:mr-12"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                  {/* Icon & Stat */}
                  <div className="flex items-center gap-6">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${solution.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                      style={{
                        boxShadow: `0 20px 40px -10px ${
                          solution.color.includes("emerald")
                            ? "rgba(16,185,129,0.3)"
                            : solution.color.includes("cyan")
                            ? "rgba(6,182,212,0.3)"
                            : "rgba(59,130,246,0.3)"
                        }`,
                      }}
                    >
                      <solution.icon
                        size={36}
                        className="text-white"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    </div>
                    <div className="lg:hidden">
                      <div
                        className={`text-4xl font-bold bg-gradient-to-br ${solution.color} bg-clip-text text-transparent`}
                      >
                        {solution.stat.value}
                      </div>
                      <div className="text-sm text-slate-500">
                        {solution.stat.label}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {solution.title}
                    </h3>
                    <p className="text-slate-600 text-lg mb-4">
                      {solution.desc}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {solution.features.map((feature, fIdx) => (
                        <span
                          key={fIdx}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-sm text-slate-700 border border-slate-200"
                        >
                          <CheckCircle
                            size={14}
                            className="text-emerald-500"
                            fill="currentColor"
                            strokeWidth={0}
                          />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stat - Desktop only */}
                  <div className="hidden lg:block text-right">
                    <div
                      className={`text-5xl font-bold bg-gradient-to-br ${solution.color} bg-clip-text text-transparent`}
                    >
                      {solution.stat.value}
                    </div>
                    <div className="text-sm text-slate-500">
                      {solution.stat.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl"
            >
              See It In Action
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DescriptionSection;
