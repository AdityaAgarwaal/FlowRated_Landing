import React, { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  Phone,
  ArrowRight,
  Sparkles,
  CheckCircle,
  Zap,
  Clock,
  TrendingUp,
  Play,
  ShoppingBag,
  Users,
  MessageCircle,
} from "lucide-react";

const Hero = () => {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phoneNumber) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phoneNumber }),
      });
      if (response.ok) {
        setIsSuccess(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background with gradient mesh */}
      <div className="absolute inset-0 bg-gradient-mesh" />
      <div className="absolute inset-0 bg-gradient-radial" />

      {/* Decorative blobs */}
      <div className="blob-1 -top-64 -right-32 opacity-60" />
      <div className="blob-2 top-1/2 -left-64 opacity-40" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Content */}
      <div className="relative container-custom pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 badge-gradient animate-fade-in">
              <Sparkles size={16} fill="currentColor" strokeWidth={0} />
              <span>AI-Powered Customer Engagement</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight animate-fade-in-up">
              Turn Every Lead Into a{" "}
              <span className="gradient-text-blue">Conversation</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl animate-fade-in-up stagger-1">
              Flowrated's AI agents engage your leads instantly across voice,
              email, WhatsApp, and 6+ channels — converting 391% more prospects
              while you focus on closing deals.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 py-4 animate-fade-in-up stagger-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <TrendingUp
                    size={22}
                    fill="white"
                    strokeWidth={0}
                    className="text-white"
                  />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">391%</div>
                  <div className="text-sm text-slate-500">More Conversions</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <Clock
                    size={22}
                    fill="white"
                    strokeWidth={0}
                    className="text-white"
                  />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">
                    &lt;60s
                  </div>
                  <div className="text-sm text-slate-500">Response Time</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Zap
                    size={22}
                    fill="white"
                    strokeWidth={0}
                    className="text-white"
                  />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">24/7</div>
                  <div className="text-sm text-slate-500">AI Availability</div>
                </div>
              </div>
            </div>

            {/* Integrations preview */}
            <div className="animate-fade-in-up stagger-3">
              <p className="text-sm text-slate-500 mb-3">
                Works with your favorite tools
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    name: "Shopify",
                    icon: ShoppingBag,
                    color: "from-green-400 to-emerald-500",
                  },
                  {
                    name: "HubSpot",
                    icon: Users,
                    color: "from-orange-400 to-rose-500",
                  },
                  {
                    name: "Salesforce",
                    icon: Zap,
                    color: "from-blue-400 to-cyan-500",
                  },
                ].map((tool) => (
                  <span
                    key={tool.name}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-slate-700 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
                  >
                    <div
                      className={`w-5 h-5 rounded bg-gradient-to-br ${tool.color} flex items-center justify-center`}
                    >
                      <tool.icon
                        size={12}
                        className="text-white"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    </div>
                    {tool.name}
                  </span>
                ))}
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600">
                  +50 more
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Demo Form */}
          <div className="relative animate-fade-in-up stagger-2">
            {/* Floating decoration */}
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl blur-2xl opacity-40 animate-float" />
            <div
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-3xl opacity-30 animate-float"
              style={{ animationDelay: "1s" }}
            />

            <div className="relative bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-slate-200">
              {/* Card header gradient line */}
              <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 rounded-b-full" />

              {/* Live indicator */}
              <div className="flex items-center gap-2 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-semibold text-emerald-600">
                  Live AI Voice Demo
                </span>
              </div>

              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <CheckCircle size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Call Incoming!
                  </h3>
                  <p className="text-slate-600">
                    Our AI agent will call you in a few seconds.
                    <br />
                    Get ready to experience the future.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                      <MessageCircle
                        size={24}
                        className="text-white"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Experience AI in Action
                      </h3>
                      <p className="text-slate-500">
                        Get a live demo call in under 60 seconds
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Smith"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Phone Number
                      </label>
                      <div className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus-within:ring-2 focus-within:ring-cyan-500/50 focus-within:border-cyan-500 transition-all">
                        <PhoneInput
                          international
                          defaultCountry="US"
                          value={phoneNumber}
                          onChange={setPhoneNumber}
                          placeholder="Enter phone number"
                          className="phone-input-custom"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="text-red-500 text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 px-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Connecting...
                        </span>
                      ) : (
                        <>
                          <Phone
                            size={20}
                            fill="currentColor"
                            strokeWidth={0}
                          />
                          Get Demo Call
                          <ArrowRight size={20} />
                        </>
                      )}
                    </button>
                  </form>

                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-slate-100">
                    <span className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle size={16} className="text-emerald-500" />
                      Free forever
                    </span>
                    <span className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle size={16} className="text-emerald-500" />
                      No card required
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Trusted by section */}
        <div className="mt-20 text-center animate-fade-in-up stagger-4">
          <p className="text-sm text-slate-500 mb-6 uppercase tracking-wider font-medium">
            Trusted by innovative teams worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-40">
            {["TechCorp", "GrowthCo", "ScaleUp", "NextGen", "FutureLabs"].map(
              (company) => (
                <span
                  key={company}
                  className="text-xl font-bold text-slate-400"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Curved bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
