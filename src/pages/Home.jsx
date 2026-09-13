const Home = () => {
    return (
        <section id="landing" className="relative min-h-screen flex items-center pt-24">
            <div className="absolute inset-0 hero-glow"></div>
            <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
                <div className="max-w-4xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-emerald-500/20 text-[10px] font-black tracking-[0.2em] text-emerald-400 mb-10 animate-pulse uppercase">
                        Protocol Live: v4.2.0
                    </div>
                    <h1 className="text-7xl lg:text-[110px] font-black leading-[0.9] tracking-tighter mb-8 italic">
                        THE ENGINE OF <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-emerald-400 to-blue-400">LIQUID ALPHA.</span>
                    </h1>
                    <p className="text-xl text-neutral-400 max-w-2xl leading-relaxed mb-12 font-medium">
                        Experience the next generation of institutional-grade portfolio tracking. Zero latency data, predictive analytics, and hyper-minimalist design.
                    </p>
                    <div className="flex flex-wrap items-center gap-6">
                        <button className="px-10 py-5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl font-black text-sm tracking-widest hover:shadow-2xl hover:shadow-violet-600/30 transition-all group active:scale-95">
                            START TRACKING <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </button>
                        <div className="flex -space-x-4">
                            <div className="w-12 h-12 rounded-full border-4 border-black bg-neutral-800 flex items-center justify-center text-xs font-bold">12k</div>
                            <div className="w-12 h-12 rounded-full border-4 border-black bg-neutral-700 flex items-center justify-center text-xs font-bold">A</div>
                            <div className="w-12 h-12 rounded-full border-4 border-black bg-neutral-600 flex items-center justify-center text-xs font-bold">+</div>
                        </div>
                        <span className="text-neutral-500 text-sm font-bold">150,000+ Institutional Users</span>
                    </div>
                </div>

                {/* <!-- Features Cards --> */}
                <div className="grid md:grid-cols-4 gap-6 mt-32">
                    <div className="p-8 rounded-[2.5rem] glass hover:bg-white/[0.05] transition-all group">
                        <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 font-bold text-xl group-hover:scale-110 transition-transform">⚡</div>
                        <h3 className="text-lg font-bold mb-3 tracking-tight">Real-Time Sync</h3>
                        <p className="text-neutral-500 text-sm leading-relaxed">Direct websocket feeds from 400+ global exchanges.</p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] glass hover:bg-white/[0.05] transition-all group">
                        <div className="w-12 h-12 bg-violet-500/20 rounded-2xl flex items-center justify-center text-violet-400 mb-6 font-bold text-xl group-hover:scale-110 transition-transform">🛡️</div>
                        <h3 className="text-lg font-bold mb-3 tracking-tight">Cold Vault</h3>
                        <p className="text-neutral-500 text-sm leading-relaxed">Multi-sig encryption for your portfolio meta-data.</p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] glass hover:bg-white/[0.05] transition-all group">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-6 font-bold text-xl group-hover:scale-110 transition-transform">📊</div>
                        <h3 className="text-lg font-bold mb-3 tracking-tight">Smart Chart</h3>
                        <p className="text-neutral-500 text-sm leading-relaxed">Advanced TA tools integrated into a minimal UI.</p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] glass hover:bg-white/[0.05] transition-all group">
                        <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center text-orange-400 mb-6 font-bold text-xl group-hover:scale-110 transition-transform">🤖</div>
                        <h3 className="text-lg font-bold mb-3 tracking-tight">AI Signals</h3>
                        <p className="text-neutral-500 text-sm leading-relaxed">Predictive trends based on social sentiment & volume.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Home
