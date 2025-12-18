import React, { useState } from "react";
import {
  Mail,
  ArrowRight,
  CheckCircle,
  Zap,
  Gift,
  Shield,
  Star,
  Users,
  Rocket,
  Clock,
  Sparkles,
} from "lucide-react";

const WaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }
    setError("");
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const benefits = [
    {
      icon: Zap,
      text: "Early Access",
      desc: "Be first to try new features",
    },
    {
      icon: Gift,
      text: "Founder Pricing",
      desc: "Lock in 50% off forever",
    },
    {
      icon: Shield,
      text: "Priority Support",
      desc: "Direct line to our team",
    },
  ];

  return (
    <section id="waitlist" className="relative overflow-hidden bg-slate-50">
      <div className="section-padding">
        <div className="container-custom">
          {/* Main content */}
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full mb-6">
                <Sparkles size={16} className="text-amber-400" />
                <span className="text-sm font-semibold">
                  Limited Early Access
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
                Ready to Transform Your
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  Sales Outreach?
                </span>
              </h2>

              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Join 2,800+ forward-thinking teams on the waitlist. Get
                exclusive early access and founder pricing.
              </p>
            </div>

            {/* Form Card */}
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 rounded-[2rem] blur-2xl" />

              <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
                {/* Top gradient bar */}
                <div className="h-1.5 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />

                <div className="p-8 md:p-12">
                  {isSuccess ? (
                    <div className="text-center py-8">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                        <CheckCircle size={40} className="text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">
                        You're on the list! 🎉
                      </h3>
                      <p className="text-slate-600 max-w-md mx-auto">
                        Check your email for confirmation. We'll reach out soon
                        with your exclusive early access.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="grid md:grid-cols-2 gap-10 items-center">
                        {/* Left - Form */}
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 mb-2">
                            Get Early Access
                          </h3>
                          <p className="text-slate-500 mb-6">
                            Be among the first to experience AI-powered sales
                            automation.
                          </p>

                          <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-slate-700 mb-2">
                                Work Email
                              </label>
                              <div className="relative">
                                <Mail
                                  size={18}
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                  type="email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="you@company.com"
                                  className="w-full pl-11 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-base"
                                />
                              </div>
                            </div>

                            {error && (
                              <p className="text-red-500 text-sm flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-red-500" />
                                {error}
                              </p>
                            )}

                            <button
                              type="submit"
                              disabled={isLoading}
                              className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 text-base"
                            >
                              {isLoading ? (
                                <>
                                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                  Joining...
                                </>
                              ) : (
                                <>
                                  Join Waitlist
                                  <ArrowRight size={18} />
                                </>
                              )}
                            </button>
                          </form>

                          <p className="text-center text-sm text-slate-400 mt-4">
                            No spam, ever. Unsubscribe anytime.
                          </p>
                        </div>

                        {/* Right - Benefits */}
                        <div className="bg-slate-50 rounded-2xl p-6 md:p-8">
                          <h4 className="font-semibold text-slate-900 mb-6 flex items-center gap-2">
                            <Star
                              size={18}
                              className="text-amber-500"
                              fill="currentColor"
                            />
                            What you'll get
                          </h4>

                          <div className="space-y-5">
                            {benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                                  <benefit.icon
                                    size={18}
                                    className="text-blue-600"
                                  />
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-900">
                                    {benefit.text}
                                  </div>
                                  <div className="text-sm text-slate-500">
                                    {benefit.desc}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Social proof */}
                          <div className="mt-8 pt-6 border-t border-slate-200">
                            <div className="flex items-center gap-4">
                              <div className="flex -space-x-2">
                                {[...Array(4)].map((_, i) => (
                                  <div
                                    key={i}
                                    className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-medium text-slate-600"
                                  >
                                    {String.fromCharCode(65 + i)}
                                  </div>
                                ))}
                              </div>
                              <div className="text-sm">
                                <span className="font-semibold text-slate-900">
                                  2,847
                                </span>
                                <span className="text-slate-500">
                                  {" "}
                                  people on waitlist
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-12 text-center">
              <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Shield size={16} className="text-emerald-500" />
                  SOC 2 Compliant
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" />
                  GDPR Ready
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="flex items-center gap-2">
                  <Zap size={16} className="text-emerald-500" />
                  99.9% Uptime
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaitlistSection;
