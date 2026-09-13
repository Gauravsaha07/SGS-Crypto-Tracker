import React from 'react'

const Footer = () => {
    return (
        <footer className="py-32 border-t border-white/5 relative bg-neutral-950">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-4 gap-20">
                    <div className="col-span-2 space-y-10">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-tr from-violet-600 to-emerald-400 rounded-2xl"></div>
                            <span className="text-4xl font-black tracking-tighter italic uppercase">NexGen</span>
                        </div>
                        <p className="text-neutral-500 text-xl font-medium max-w-sm leading-relaxed italic">
                            "Building the interface for the future economic sovereign."
                        </p>
                        <div className="flex gap-6">
                            <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">𝕏</div>
                            <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">🌐</div>
                            <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer">💬</div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h5 className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.4em]">Protocols</h5>
                        <ul className="space-y-4 text-neutral-400 font-bold text-sm">
                            <li className="hover:text-emerald-400 transition-all cursor-pointer italic uppercase tracking-tighter">Liquidity Aggregator</li>
                            <li className="hover:text-emerald-400 transition-all cursor-pointer italic uppercase tracking-tighter">Yield Optimizer</li>
                            <li className="hover:text-emerald-400 transition-all cursor-pointer italic uppercase tracking-tighter">Risk Assessment</li>
                            <li className="hover:text-emerald-400 transition-all cursor-pointer italic uppercase tracking-tighter">Governance</li>
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h5 className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.4em]">Developer</h5>
                        <ul className="space-y-4 text-neutral-400 font-bold text-sm">
                            <li className="hover:text-violet-400 transition-all cursor-pointer italic uppercase tracking-tighter">Documentation</li>
                            <li className="hover:text-violet-400 transition-all cursor-pointer italic uppercase tracking-tighter">API Reference</li>
                            <li className="hover:text-violet-400 transition-all cursor-pointer italic uppercase tracking-tighter">Status Cloud</li>
                            <li className="hover:text-violet-400 transition-all cursor-pointer italic uppercase tracking-tighter">Security Lab</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[10px] font-black text-neutral-700 uppercase tracking-[0.5em]">© 2024 NEXGEN FINANCE PROTOCOL. NO WARRANTY EXPRESSED.</p>
                    <div className="flex gap-10 text-[10px] font-black text-neutral-700 uppercase tracking-widest italic">
                        <a href="#" className="hover:text-white transition-all">Privacy</a>
                        <a href="#" className="hover:text-white transition-all">Terms</a>
                        <a href="#" className="hover:text-white transition-all">Audit</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
