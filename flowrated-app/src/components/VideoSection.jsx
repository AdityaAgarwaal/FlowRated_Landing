import React from 'react';
import { Play } from 'lucide-react';

export default function VideoSection() {
    return (
        <section className="py-24 bg-slate-50 border-y border-slate-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-xs font-bold uppercase tracking-wide mb-6">
                    See it in action
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">
                    Watch Flowrated Handle Complex Sales Calls
                </h2>

                <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/10 group cursor-pointer">
                    {/* Placeholder for video - simulating a thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                                <Play className="ml-1 text-white fill-white" size={32} />
                            </div>
                            <p className="text-slate-400 font-medium">Click to watch demo</p>
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 p-6 opacity-50">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
