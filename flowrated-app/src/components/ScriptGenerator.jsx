import React, { useState, useRef } from 'react';
import { Sparkles, Loader2, Play } from 'lucide-react';

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || "";

export default function ScriptGenerator() {
    const [businessType, setBusinessType] = useState('');
    const [callGoal, setCallGoal] = useState('');
    const [script, setScript] = useState('');
    const [loading, setLoading] = useState(false);
    const [audioLoading, setAudioLoading] = useState(false);
    const [audioUrl, setAudioUrl] = useState(null);
    const audioRef = useRef(null);

    const generateScript = async () => {
        if (!businessType || !callGoal) return;
        setLoading(true);
        setScript('');
        setAudioUrl(null); // Reset audio

        try {
            // OPENAI API CALL (Text Generation)
            const prompt = `You are an expert sales script writer. Write a short, punchy, 3-turn cold call script for a ${businessType} company trying to ${callGoal}. Keep it under 100 words. Format it as "Agent: [text]".`;

            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-3.5-turbo",
                    messages: [{ role: "user", content: prompt }],
                    max_tokens: 150
                })
            });

            const data = await response.json();
            const generatedText = data.choices?.[0]?.message?.content;
            setScript(generatedText || "Could not generate script. Please try again.");

        } catch (error) {
            console.error("OpenAI API Error:", error);
            setScript("Error generating script. Check console.");
        } finally {
            setLoading(false);
        }
    };

    const generateAudio = async () => {
        if (!script) return;
        setAudioLoading(true);

        try {
            // Extract just the first line or a nice intro for the TTS to read
            // We'll strip "Agent:" labels for better speech
            const introText = script.split('\n')[0].replace(/^(Agent|Lead):/i, '').trim();

            // OPENAI API CALL (Text-to-Speech)
            const response = await fetch('https://api.openai.com/v1/audio/speech', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "tts-1",
                    input: introText,
                    voice: "alloy"
                })
            });

            if (!response.ok) throw new Error('TTS request failed');

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            setAudioUrl(url);

        } catch (error) {
            console.error("TTS Error:", error);
        } finally {
            setAudioLoading(false);
        }
    };

    return (
        <div id="script-lab" className="py-20 bg-slate-950 border-t border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row gap-12 items-start">

                    {/* Controls */}
                    <div className="w-full md:w-1/3 space-y-6">
                        <div>
                            <div className="flex items-center gap-2 text-indigo-400 mb-2">
                                <Sparkles size={18} />
                                <span className="text-sm font-semibold uppercase tracking-wider">AI Script Lab</span>
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Design your Agent</h2>
                            <p className="text-slate-400 text-sm">
                                Not sure what to say? Use OpenAI to generate high-converting scripts tailored to your business instantly.
                            </p>
                        </div>

                        <div className="space-y-4 bg-white/5 p-6 rounded-2xl border border-white/5">
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1.5">Business Type</label>
                                <input
                                    type="text"
                                    value={businessType}
                                    onChange={(e) => setBusinessType(e.target.value)}
                                    placeholder="e.g. Solar Panel Installation"
                                    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1.5">Goal of Call</label>
                                <input
                                    type="text"
                                    value={callGoal}
                                    onChange={(e) => setCallGoal(e.target.value)}
                                    placeholder="e.g. Schedule a home consultation"
                                    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                                />
                            </div>
                            <button
                                onClick={generateScript}
                                disabled={loading || !businessType || !callGoal}
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium py-3 rounded-lg transition-all disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                                Generate Script ✨
                            </button>
                        </div>
                    </div>

                    {/* Preview Window */}
                    <div className="w-full md:w-2/3">
                        <div className="bg-slate-900 rounded-2xl border border-white/10 overflow-hidden min-h-[400px] flex flex-col">
                            {/* Header */}
                            <div className="px-6 py-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                                </div>
                                <div className="text-xs font-mono text-slate-500">script_preview.txt</div>
                            </div>

                            {/* Content */}
                            <div className="p-8 flex-1 font-mono text-sm leading-relaxed overflow-y-auto max-h-[500px]">
                                {loading ? (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                                        <Loader2 className="animate-spin text-indigo-500" size={32} />
                                        <p>OpenAI is writing your script...</p>
                                    </div>
                                ) : script ? (
                                    <div className="whitespace-pre-wrap text-slate-300 animate-in fade-in duration-500">
                                        {script}
                                    </div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2 opacity-50">
                                        <Sparkles size={32} />
                                        <p>Enter details to generate a script</p>
                                    </div>
                                )}
                            </div>

                            {/* Audio Player Footer */}
                            {script && (
                                <div className="p-4 bg-slate-950 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => {
                                                if (audioUrl) {
                                                    audioRef.current?.play();
                                                } else {
                                                    generateAudio();
                                                }
                                            }}
                                            disabled={audioLoading}
                                            className="w-10 h-10 rounded-full bg-indigo-500 hover:bg-indigo-400 flex items-center justify-center text-white transition-colors disabled:opacity-50"
                                        >
                                            {audioLoading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} fill="currentColor" />}
                                        </button>
                                        <div>
                                            <div className="text-sm font-medium text-white">Audio Preview</div>
                                            <div className="text-xs text-slate-400">Powered by OpenAI TTS</div>
                                        </div>
                                    </div>
                                    {audioUrl && (
                                        <audio
                                            ref={audioRef}
                                            src={audioUrl}
                                            onPlay={() => { }} // Could add state for playing visualizer
                                            onEnded={() => { }}
                                            className="hidden"
                                        />
                                    )}
                                    {audioUrl && (
                                        <div className="text-xs text-indigo-400 font-medium px-2 py-1 bg-indigo-500/10 rounded">
                                            Ready to play
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
