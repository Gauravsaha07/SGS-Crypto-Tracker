import React, { useContext, useEffect } from 'react'
import CoinContext from '../context/CoinContext'
import { useParams } from 'react-router-dom'
import { fetchCoin } from '../context/ContextService'

const CoinDetails = () => {

    const { dispatch, coin} = useContext(CoinContext)

    const { cid } = useParams()

    const customStyle = {
        backgroundImage: "radial-gradient(#fff 1px, transparent 1px);",
        backgroundSize: "40px 40px;"
    }

    const getCoin = async (cid) => {
        const data = await fetchCoin(cid)
        dispatch({
            type: "FETCH_COIN",
            payload: data
        })
    }

    useEffect(() => {
        getCoin(cid)
    }, [cid])

    if(!coin) {
        return(
            <h1>Loading....</h1>
        )
    }

    return (
        <section id="details" className="min-h-screen py-32 relative">
            {/* <!-- Floating Glow --> */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/5 rounded-full blur-[160px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12">
                    {/* <!-- CHART SECTION --> */}
                    <div className="lg:col-span-8 space-y-12">
                        <div className="flex flex-wrap items-center justify-between gap-8">
                            <div className="flex items-center gap-8">
                                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-700 rounded-[2rem] flex items-center justify-center text-white text-4xl font-black shadow-2xl">₿</div>
                                <div>
                                    <h2 className="text-6xl font-black italic tracking-tighter mb-1 uppercase">{coin.name} <span className="text-neutral-600 font-medium">BTC</span></h2>
                                    <div className="flex items-center gap-6">
                                        <span className="text-3xl font-bold text-neutral-300 tracking-tighter font-mono">$ {coin.market_data.current_price.usd}</span>
                                        <span className="text-xs font-black px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">+4.25% (24H)</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex bg-neutral-900/50 p-1 rounded-2xl border border-white/5">
                                <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-neutral-800 transition-all">1H</button>
                                <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase bg-violet-600 text-white shadow-xl shadow-violet-600/20">1D</button>
                                <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-neutral-800 transition-all">1W</button>
                                <button className="px-6 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-neutral-800 transition-all">1M</button>
                            </div>
                        </div>

                        {/* <!-- Advanced Chart Interface --> */}
                        <div className="aspect-[16/9] w-full rounded-[3rem] glass border-white/10 relative overflow-hidden flex flex-col justify-end p-12 group cursor-crosshair">
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={customStyle}></div>

                            <svg className="absolute inset-0 w-full h-[60%]" viewBox="0 0 1000 400" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                                    </linearGradient>
                                    <filter id="blur">
                                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
                                    </filter>
                                </defs>
                                {/* <!-- Ambient Glow Layer --> */}
                                <path d="M0,300 Q100,280 200,320 T400,200 T600,280 T800,100 T1000,150 L1000,400 L0,400 Z" fill="url(#chartGlow)"></path>
                                {/* <!-- Main Line --> */}
                                <path d="M0,300 Q100,280 200,320 T400,200 T600,280 T800,100 T1000,150" fill="none" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" shadow-xl></path>
                            </svg>

                            {/* <!-- Interaction Tooltip --> */}
                            <div className="absolute left-[70%] top-[30%] -translate-x-1/2 flex flex-col items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase mb-3 border-violet-500/30">$65,120.44</div>
                                <div className="w-0.5 h-[200px] bg-gradient-to-b from-violet-500 to-transparent"></div>
                                <div className="w-4 h-4 bg-white rounded-full border-4 border-violet-500 shadow-[0_0_20px_#8b5cf6]"></div>
                            </div>

                            <div className="relative flex justify-between items-end">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.2em]">Volume Node</span>
                                    <div className="flex gap-1 h-12 items-end">
                                        <div className="w-1.5 h-4 bg-neutral-800 rounded-full"></div>
                                        <div className="w-1.5 h-8 bg-neutral-800 rounded-full"></div>
                                        <div className="w-1.5 h-12 bg-violet-600/50 rounded-full"></div>
                                        <div className="w-1.5 h-6 bg-neutral-800 rounded-full"></div>
                                        <div className="w-1.5 h-9 bg-neutral-800 rounded-full"></div>
                                        <div className="w-1.5 h-5 bg-neutral-800 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-neutral-400 italic">Historical High: $73,120.00</p>
                                    <p className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.2em] mt-1 italic">Last Update: 2s ago</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <!-- SIDEBAR STATS --> */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="glass p-10 rounded-[3rem] border-white/10 space-y-10">
                            <div>
                                <h3 className="text-[10px] font-black text-neutral-500 mb-6 uppercase tracking-[0.4em]">Asset Economics</h3>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center group">
                                        <span className="text-sm font-medium text-neutral-400 group-hover:text-white transition-all">Market Capitalization</span>
                                        <span className="text-lg font-bold tracking-tighter">$1.264 Trillion</span>
                                    </div>
                                    <div className="flex justify-between items-center group">
                                        <span className="text-sm font-medium text-neutral-400 group-hover:text-white transition-all">Net Volume (24H)</span>
                                        <span className="text-lg font-bold tracking-tighter">$38.12 Billion</span>
                                    </div>
                                    <div className="flex justify-between items-center group">
                                        <span className="text-sm font-medium text-neutral-400 group-hover:text-white transition-all">Relative Strength (RSI)</span>
                                        <span className="text-lg font-bold tracking-tighter text-emerald-400">62.8</span>
                                    </div>
                                    <div className="flex justify-between items-center group">
                                        <span className="text-sm font-medium text-neutral-400 group-hover:text-white transition-all">Circulating Ratio</span>
                                        <span className="text-lg font-bold tracking-tighter italic">94.12%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 border-t border-white/5 space-y-4">
                                <button className="w-full py-6 bg-white text-black font-black text-xs tracking-[0.3em] rounded-[1.5rem] hover:bg-neutral-200 transition-all shadow-xl shadow-white/5 active:scale-95 uppercase">EXECUTE BUY</button>
                                <button className="w-full py-6 bg-neutral-900 text-white border border-white/5 font-black text-xs tracking-[0.3em] rounded-[1.5rem] hover:bg-neutral-800 transition-all active:scale-95 uppercase">INITIATE SELL</button>
                            </div>
                        </div>

                        <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-500/10 via-emerald-600/5 to-transparent border border-emerald-500/20">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                                <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase">Signal Alpha</span>
                            </div>
                            <p className="text-sm font-medium leading-relaxed italic text-neutral-400">
                                "Bullish divergence detected on the daily timeframe. Major accumulation phase in progress across institutional sub-wallets."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CoinDetails
