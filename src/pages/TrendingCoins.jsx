import React, { useContext, useEffect } from 'react'
import { fetchTrendingCoins } from '../context/ContextService'
import CoinContext from '../context/CoinContext'

const TrendingCoins = () => {

    const { dispatch, trendingCoins } = useContext(CoinContext)




    const getTrendingCoins = async () => {
        const data = await fetchTrendingCoins()
        dispatch({
            type: "FETCH_TRENDING",
            payload: data
        })
    }


    useEffect(() => {
        getTrendingCoins()
    }, [])

    if (trendingCoins.length === 0) {
        return (
            <h1 className="text-2xl text-center mt-12">Loading...</h1>
        )
    }



    return (
        <section id="trending" className="min-h-screen py-32 bg-neutral-950/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
                    <div className="space-y-4">
                        <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase">Market Trends</h2>
                        <p className="text-neutral-500 text-lg font-medium">Capture the momentum across all liquidity pools.</p>
                    </div>
                    <div className="flex gap-3 p-2 bg-neutral-900 rounded-[2rem] border border-white/5">
                        <button className="px-8 py-3 bg-white text-black font-bold text-xs rounded-[1.5rem] tracking-widest uppercase">Volume</button>
                        <button className="px-8 py-3 hover:bg-white/5 text-neutral-400 hover:text-white font-bold text-xs rounded-[1.5rem] tracking-widest uppercase transition-all">New Assets</button>
                        <button className="px-8 py-3 hover:bg-white/5 text-neutral-400 hover:text-white font-bold text-xs rounded-[1.5rem] tracking-widest uppercase transition-all">Top Gainers</button>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* <!-- Asset Header --> */}
                    <div className="grid grid-cols-4 lg:grid-cols-6 px-10 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-600 border-b border-white/5">
                        <div className="col-span-2">Blockchain / Asset</div>
                        <div className="text-right">Market Price</div>
                        <div className="text-right">Rank</div>
                        <div className="text-right">Rank</div>
                    </div>
                    {
                        trendingCoins.map(coin => {
                            return (
                                <div key={coin?.item.coin_id} className="group cursor-pointer" >
                                    <div className="grid grid-cols-4 lg:grid-cols-6 px-10 py-10 rounded-[3rem] glass border-transparent hover:border-violet-500/30 hover:bg-white/[0.04] transition-all duration-500 items-center">
                                        <div className="col-span-2 flex items-center gap-6">
                                            <img className='h-12 w-12 rounded-full' src={coin?.item.large} alt="" />
                                            <div>
                                                <h4 className="text-2xl font-bold italic tracking-tight">{coin?.item.name}</h4>
                                                <span className="text-xs text-neutral-500 font-bold tracking-widest uppercase">Tier 1 / BTC</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold tracking-tighter">{coin?.item.price_btc.toFixed(6)}</p>
                                            <span className="text-[10px] text-neutral-500 font-black uppercase">BTC</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 font-black text-sm tracking-tighter">{coin?.item.market_cap_rank}</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 font-black text-sm tracking-tighter">{coin?.item.symbol}</span>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>

                <div className="mt-20 text-center">
                    <button className="text-neutral-500 font-black text-xs tracking-[0.4em] hover:text-white transition-all uppercase">Load Complete Asset List (20,000+)</button>
                </div>
            </div>
        </section >
    )
}

export default TrendingCoins
