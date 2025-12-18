import React from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  Linkedin,
  Instagram,
  Bot,
  Brain,
  BarChart3,
  Shield,
  Users,
  Plug,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Database,
  Layers,
  Workflow,
  Target,
  Headphones,
} from "lucide-react";

const FeaturesSection = () => {
  // Using correct icons for each channel
  const channels = [
    {
      icon: Phone,
      name: "Voice",
      desc: "Inbound & Outbound Calls",
      color: "from-emerald-400 to-emerald-600",
    },
    {
      icon: Mail,
      name: "Email",
      desc: "Automated Sequences",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: MessageCircle,
      name: "WhatsApp",
      desc: "Business Messaging",
      color: "from-green-400 to-green-600",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      desc: "Professional Outreach",
      color: "from-sky-500 to-blue-600",
    },
    {
      icon: Instagram,
      name: "Instagram",
      desc: "DM Automation",
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: MessageCircle,
      name: "WeChat",
      desc: "China Market Access",
      color: "from-green-500 to-emerald-600",
    },
  ];

  const features = [
    {
      icon: Bot,
      title: "Human-Like AI Conversations",
      desc: "Our AI understands context, handles objections naturally, and drives conversions like your top performer. No robotic scripts.",
      highlight: true,
    },
    {
      icon: Brain,
      title: "Self-Learning Intelligence",
      desc: "AI that continuously improves from every interaction. It learns your product, audience preferences, and winning strategies automatically.",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics Dashboard",
      desc: "Track every conversation, measure conversion rates, and get actionable insights. Know what's working and optimize instantly.",
    },
    {
      icon: Shield,
      title: "Enterprise-Grade Security",
      desc: "SOC 2 Type II compliant with end-to-end encryption. GDPR and CCPA ready. Your data stays protected, always.",
    },
    {
      icon: Target,
      title: "Smart Lead Scoring",
      desc: "AI automatically qualifies and scores leads based on engagement, intent signals, and conversation quality.",
    },
    {
      icon: Headphones,
      title: "Seamless Human Handoff",
      desc: "AI knows when to escalate. Smooth transitions to your team with full context and conversation history.",
    },
  ];

  const integrations = [
    { name: "Shopify", featured: true },
    { name: "Salesforce", featured: true },
    { name: "HubSpot", featured: true },
    { name: "Slack" },
    { name: "Calendly" },
    { name: "Zapier" },
    { name: "Pipedrive" },
    { name: "Zoho CRM" },
    { name: "Monday" },
    { name: "Intercom" },
    { name: "Zendesk" },
    { name: "Stripe" },
  ];

  return (
    <section id="features" className="relative overflow-hidden">
      {/* Omnichannel Section - Gradient background */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.15),transparent)]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')]" />

        <div className="relative container-custom">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-semibold mb-6 border border-cyan-500/20">
              <Layers size={16} fill="currentColor" strokeWidth={0} />
              True Omnichannel
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              One Platform,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Every Channel
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Engage prospects wherever they are. Our AI seamlessly manages
              conversations across 6+ channels from a single unified platform.
            </p>
          </div>

          {/* Channel cards - Glass effect */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {channels.map((channel, idx) => (
              <div
                key={idx}
                className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Glow effect on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${channel.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                />
                <div
                  className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${channel.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <channel.icon
                    size={24}
                    className="text-white"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {channel.name}
                </h3>
                <p className="text-sm text-slate-400">{channel.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "6+", label: "Channels Supported" },
              { value: "50M+", label: "Messages Sent" },
              { value: "98%", label: "Delivery Rate" },
              { value: "24/7", label: "Always Available" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-px">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <path
              d="M0 0L48 10.7C96 21 192 43 288 53.3C384 64 480 64 576 58.7C672 53 768 43 864 42.7C960 43 1056 53 1152 58.7C1248 64 1344 64 1392 64L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V0Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* Features grid section */}
      <div className="relative bg-white section-padding">
        {/* Decorative elements */}
        <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full blur-3xl opacity-70 -translate-x-1/2" />
        <div className="absolute bottom-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-slate-50 to-blue-50 rounded-full blur-3xl opacity-60 translate-x-1/2" />

        <div className="relative container-custom">
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 badge-gradient mb-6">
              <Sparkles size={16} fill="currentColor" strokeWidth={0} />
              Powerful Features
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Built for{" "}
              <span className="gradient-text-blue">Serious Growth</span>
            </h2>
            <p className="text-xl text-slate-600">
              Everything you need to scale outbound, qualify leads, and close
              more deals — without adding headcount
            </p>
          </div>

          {/* Features - Bento grid style */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`group relative ${
                  feature.highlight
                    ? "md:col-span-2 lg:col-span-1 lg:row-span-2"
                    : ""
                }`}
              >
                <div
                  className={`h-full rounded-3xl p-8 transition-all duration-500 ${
                    feature.highlight
                      ? "bg-gradient-to-br from-slate-900 to-slate-800 border-0 shadow-2xl"
                      : "bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xl"
                  }`}
                >
                  {/* Gradient accent line */}
                  {!feature.highlight && (
                    <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}

                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                      feature.highlight
                        ? "bg-gradient-to-br from-cyan-500 to-blue-500"
                        : "bg-gradient-to-br from-slate-800 to-slate-700 shadow-lg"
                    }`}
                  >
                    <feature.icon
                      size={26}
                      className="text-white"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  </div>

                  <h3
                    className={`text-xl font-bold mb-3 ${
                      feature.highlight ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  <p
                    className={`leading-relaxed ${
                      feature.highlight ? "text-slate-300" : "text-slate-600"
                    } ${feature.highlight ? "text-lg" : ""}`}
                  >
                    {feature.desc}
                  </p>

                  {feature.highlight && (
                    <div className="mt-8 pt-6 border-t border-slate-700">
                      <a
                        href="#demo"
                        className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:gap-3 transition-all"
                      >
                        Experience the difference
                        <ArrowRight size={18} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integrations Section - E-commerce & CRM focus */}
      <div className="relative bg-slate-50 section-padding overflow-hidden">
        {/* Decorative blobs */}
        <div className="blob-1 top-0 right-0 opacity-30" />
        <div className="blob-2 bottom-0 left-0 opacity-20" />

        <div className="relative container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 badge-gradient mb-6">
              <Plug size={16} fill="currentColor" strokeWidth={0} />
              Seamless Integrations
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Works With Your{" "}
              <span className="gradient-text-blue">Existing Stack</span>
            </h2>
            <p className="text-xl text-slate-600">
              Connect with 50+ tools you already use. Native integrations with
              all major CRMs, e-commerce platforms, and productivity tools.
            </p>
          </div>

          {/* Featured integrations - 3D card effect */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Shopify */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mb-6 shadow-lg">
                  <ShoppingBag
                    size={32}
                    className="text-white"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <div className="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-3">
                  Featured Integration
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Shopify
                </h3>
                <p className="text-slate-600 mb-4">
                  Sync your product catalog, trigger abandoned cart recovery,
                  and provide instant order support through AI.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Product recommendations
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Order tracking automation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Abandoned cart recovery
                  </li>
                </ul>
              </div>
            </div>

            {/* Salesforce */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center mb-6 shadow-lg">
                  <Database
                    size={32}
                    className="text-white"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <div className="inline-flex px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-3">
                  Featured Integration
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Salesforce
                </h3>
                <p className="text-slate-600 mb-4">
                  Bi-directional sync with your CRM. Auto-update lead stages,
                  log activities, and trigger workflows.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Real-time lead sync
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Activity logging
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Custom field mapping
                  </li>
                </ul>
              </div>
            </div>

            {/* HubSpot */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-rose-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center mb-6 shadow-lg">
                  <Workflow
                    size={32}
                    className="text-white"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <div className="inline-flex px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-3">
                  Featured Integration
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  HubSpot
                </h3>
                <p className="text-slate-600 mb-4">
                  Native integration with HubSpot CRM and Marketing Hub.
                  Automate your entire sales funnel.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    Deal pipeline automation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    Contact enrichment
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    Workflow triggers
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* All integrations */}
          <div className="text-center">
            <p className="text-sm text-slate-500 mb-6 uppercase tracking-wider font-medium">
              Plus 50+ more integrations
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {integrations
                .filter((i) => !i.featured)
                .map((tool) => (
                  <div
                    key={tool.name}
                    className="px-5 py-2.5 bg-white rounded-full border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-slate-700 font-medium"
                  >
                    {tool.name}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
