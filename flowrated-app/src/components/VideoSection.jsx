import React, { useState } from "react";
import {
  Play,
  Pause,
  Bot,
  User,
  CheckCircle,
  Clock,
  Calendar,
  Sparkles,
  TrendingUp,
  Phone,
  ArrowRight,
} from "lucide-react";

// Pre-generated static waveform heights (stable across renders)
const WAVEFORM_HEIGHTS = [
  45, 62, 28, 71, 35, 58, 42, 67, 25, 53, 38, 72, 31, 64, 47, 55, 29, 68, 41,
  59, 33, 70, 44, 52, 36, 65, 48, 57, 27, 63, 39, 69, 46, 54, 32, 66, 43, 60,
  34, 56,
];

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const conversation = [
    {
      speaker: "ai",
      text: "Hi Sarah! This is Alex from Flowrated. I noticed you checked out our platform yesterday. Do you have a quick moment to chat?",
      time: "0:00",
    },
    {
      speaker: "user",
      text: "Oh hey, yes I was looking at it for our sales team. We're struggling with response times.",
      time: "0:08",
    },
    {
      speaker: "ai",
      text: "I totally understand. Many of our clients faced the same issue. In fact, we helped TechCorp reduce their response time from 4 hours to under 60 seconds. Would you like to see how?",
      time: "0:15",
    },
    {
      speaker: "user",
      text: "That's impressive! Yes, I'd love to learn more.",
      time: "0:28",
    },
    {
      speaker: "ai",
      text: "Perfect! I can set up a personalized demo with our team. Does Thursday at 2 PM work for you?",
      time: "0:32",
    },
  ];

  const stats = [
    { value: "2:34", label: "Avg. Call Duration", icon: Clock },
    { value: "47%", label: "Meeting Book Rate", icon: Calendar },
    { value: "98%", label: "Call Quality Score", icon: Sparkles },
    { value: "3.9x", label: "ROI Improvement", icon: TrendingUp },
  ];

  const capabilities = [
    "Natural conversation flow",
    "Objection handling",
    "Meeting scheduling",
    "CRM auto-logging",
    "Sentiment analysis",
    "Multi-language support",
  ];

  return (
    <section id="demo" className="relative overflow-hidden">
      {/* Dark gradient background */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 section-padding">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(6,182,212,0.15),transparent)]" />
        <div className="absolute top-1/2 -left-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        {/* Floating shapes */}
        <div className="absolute top-20 right-1/3 w-16 h-16 border border-cyan-500/20 rounded-2xl rotate-12 opacity-40" />
        <div className="absolute bottom-32 left-1/3 w-12 h-12 border border-blue-500/20 rounded-xl -rotate-12 opacity-40" />
        <div className="absolute top-1/2 right-20 w-8 h-8 bg-cyan-500/10 rounded-lg rotate-45" />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')]" />

        <div className="relative container-custom">
          {/* Section header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-semibold mb-6 border border-cyan-500/20">
              <Play size={16} fill="currentColor" strokeWidth={0} />
              Live Demo
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Watch AI Close a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Real Deal
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              See how our AI handles a complete sales conversation — from cold
              outreach to meeting booked in under 3 minutes.
            </p>
          </div>

          {/* Demo container */}
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left - Voice visualization */}
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-lg opacity-20" />
                <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8 h-full">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                        <Bot
                          size={24}
                          className="text-white"
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      </div>
                      <div>
                        <div className="text-white font-semibold">
                          Flowrated AI
                        </div>
                        <div className="text-slate-400 text-sm">
                          Voice Agent • Alex
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                      <span className="text-emerald-400 text-sm font-medium">
                        Live
                      </span>
                    </div>
                  </div>

                  {/* Waveform visualization */}
                  <div className="relative h-40 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 flex items-center justify-center gap-1">
                      {WAVEFORM_HEIGHTS.map((height, i) => (
                        <div
                          key={i}
                          className={`w-1 rounded-full transition-all duration-300 ${
                            isPlaying ? "bg-cyan-400" : "bg-slate-600"
                          }`}
                          style={{
                            height: `${isPlaying ? height : 20}%`,
                            opacity: isPlaying ? 0.5 + height / 140 : 0.3,
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Play button */}
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-cyan-500/50"
                    >
                      {isPlaying ? (
                        <Pause
                          size={32}
                          className="text-white"
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      ) : (
                        <Play
                          size={32}
                          className="text-white ml-1"
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      )}
                    </button>
                  </div>

                  {/* Call info */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Duration: 2:34</span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle
                        size={14}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                      Meeting Booked
                    </span>
                  </div>

                  {/* Capabilities */}
                  <div className="mt-8 pt-6 border-t border-slate-700/50">
                    <p className="text-sm text-slate-500 mb-3">
                      AI Capabilities Active
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {capabilities.slice(0, 4).map((cap, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-full bg-slate-700/50 text-xs text-slate-300"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Conversation transcript */}
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-lg opacity-15" />
                <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8 h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="text-white font-semibold">
                        Live Transcript
                      </h4>
                      <p className="text-sm text-slate-500">
                        Sarah from TechCo
                      </p>
                    </div>
                    <span className="text-xs text-slate-500">
                      Auto-scrolling
                    </span>
                  </div>

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                    {conversation.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex gap-3 ${
                          msg.speaker === "user" ? "flex-row-reverse" : ""
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            msg.speaker === "ai"
                              ? "bg-gradient-to-br from-cyan-500 to-blue-500"
                              : "bg-slate-600"
                          }`}
                        >
                          {msg.speaker === "ai" ? (
                            <Bot
                              size={16}
                              className="text-white"
                              fill="currentColor"
                              strokeWidth={0}
                            />
                          ) : (
                            <User
                              size={16}
                              className="text-white"
                              fill="currentColor"
                              strokeWidth={0}
                            />
                          )}
                        </div>
                        <div
                          className={`max-w-[85%] ${
                            msg.speaker === "user" ? "text-right" : ""
                          }`}
                        >
                          <div
                            className={`rounded-2xl px-4 py-3 ${
                              msg.speaker === "ai"
                                ? "bg-slate-700/50 text-slate-200"
                                : "bg-cyan-600/20 text-cyan-100"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">
                              {msg.text}
                            </p>
                          </div>
                          <span className="text-xs text-slate-600 mt-1 inline-block">
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 text-center hover:border-cyan-500/30 transition-colors">
                    <stat.icon
                      size={24}
                      className="text-cyan-400 mx-auto mb-3"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <a
                href="#waitlist"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-400 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/25"
              >
                <Phone size={20} fill="currentColor" strokeWidth={0} />
                Try It Yourself
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Wave transition to light */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 64L60 69.3C120 75 240 85 360 80C480 75 600 53 720 48C840 43 960 53 1080 58.7C1200 64 1320 64 1380 64L1440 64V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V64Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default VideoSection;
