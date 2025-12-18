import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DescriptionSection from "./components/DescriptionSection";
import FeaturesSection from "./components/FeaturesSection";
import VideoSection from "./components/VideoSection";
import HowItWorksSection from "./components/HowItWorksSection";
import WaitlistSection from "./components/WaitlistSection";
import {
  Zap,
  Twitter,
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function App() {
  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Integrations", href: "#features" },
      { name: "Demo", href: "#demo" },
      { name: "Pricing", href: "#pricing" },
      { name: "Changelog", href: "#changelog" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Blog", href: "#blog" },
      { name: "Press Kit", href: "#press" },
      { name: "Contact", href: "#contact" },
    ],
    resources: [
      { name: "Documentation", href: "#docs" },
      { name: "API Reference", href: "#api" },
      { name: "Help Center", href: "#help" },
      { name: "Community", href: "#community" },
      { name: "Status", href: "#status" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "GDPR", href: "#gdpr" },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <DescriptionSection />
        <FeaturesSection />
        <VideoSection />
        <HowItWorksSection />
        <WaitlistSection />
      </main>

      {/* Footer */}
      <footer className="relative bg-slate-900 pt-20 pb-8 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

        <div className="relative container-custom">
          {/* Top section */}
          <div className="grid lg:grid-cols-2 gap-12 pb-12 border-b border-slate-800">
            {/* Brand */}
            <div className="space-y-6">
              <a href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <Zap
                    size={20}
                    fill="white"
                    strokeWidth={0}
                    className="text-white"
                  />
                </div>
                <span className="text-xl font-bold text-white">
                  Flow<span className="text-cyan-400">rated</span>
                </span>
              </a>
              <p className="text-slate-400 max-w-md leading-relaxed">
                The AI-powered customer engagement platform that transforms how
                businesses connect with prospects. More conversations, more
                conversions, less effort.
              </p>

              {/* Contact info */}
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:hello@flowrated.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                >
                  <Mail size={16} />
                  hello@flowrated.com
                </a>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                >
                  <Phone size={16} />
                  +1 (234) 567-890
                </a>
                <div className="flex items-center gap-3 text-slate-400">
                  <MapPin size={16} />
                  San Francisco, CA
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-cyan-500/20 hover:border-cyan-500/50 border border-slate-700 flex items-center justify-center transition-all group"
                  >
                    <social.icon
                      size={18}
                      className="text-slate-400 group-hover:text-cyan-400 transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="text-white font-semibold mb-4">Product</h4>
                <ul className="space-y-3">
                  {footerLinks.product.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Company</h4>
                <ul className="space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Resources</h4>
                <ul className="space-y-3">
                  {footerLinks.resources.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Legal</h4>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Flowrated. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                🔒 SOC 2 Compliant
              </span>
              <span className="flex items-center gap-2">🌍 GDPR Ready</span>
              <span className="flex items-center gap-2">⚡ 99.9% Uptime</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
