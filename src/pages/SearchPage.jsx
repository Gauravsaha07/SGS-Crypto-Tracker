import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CoinContext from '../context/CoinContext'
import { searchCoins } from '../context/ContextService'

const SearchPage = () => {

    const { dispatch, searchedCoins } = useContext(CoinContext)

    const [text, setText] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        const data = await searchCoins(text)
        dispatch({
            type: "SEARCH_COINS",
            payload: data
        })
    }


    if (searchCoins.length === 0) {
        return (
            <h1 className='text-center text-white font-bold'>SGS Loading.....</h1>
        )
    }

    return (
        <section id="search" className="min-h-screen py-32 bg-black">
            <div className="max-w-7xl mx-auto px-6">

                <form onSubmit={handleSubmit} className='p-4 w-full'>
                    <input value={text} onChange={(e) => setText(e.target.value)} type="text" className='p-4 rounded-md border border-gray-300 placeholder:text-gray-700-text-gray-300 w-full' placeholder='Search Here' />
                    <button className='bg-emerald-500 hover:bg-emerald-600 w-full p-4 rounded-md cursor-pointer font-bold text-white my-4'>Search</button>
                </form>

                {/* <div className="max-w-4xl mx-auto text-center mb-24">
                    <h2 className="text-6xl lg:text-8xl font-black italic tracking-tighter mb-10 uppercase">Global Directory</h2>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-violet-600/20 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                        <input type="text" placeholder="QUERY ASSET / PROTOCOL / WALLET..." className="relative w-full bg-neutral-900 border border-white/5 rounded-[2.5rem] px-10 py-8 text-xl font-bold tracking-tight focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all uppercase italic" />
                        <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-2">
                            <span className="text-[10px] font-black text-neutral-600 bg-black px-3 py-1.5 rounded-lg border border-white/5">SEARCH</span>
                            <span className="text-[10px] font-black text-neutral-600 bg-black px-3 py-1.5 rounded-lg border border-white/5">⌘ K</span>
                        </div>
                    </div>
                </div> */}

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* <!-- Result Card 1 --> */}

                    {
                        searchedCoins.map((coin) => {
                            return (
                                <div key={coin.id} className="p-10 rounded-[3rem] glass border-transparent hover:border-violet-500/30 hover:bg-white/[0.04] transition-all duration-500 group cursor-pointer text-center">
                                    <Link to={`/coin/${coin.id}`}>
                                        <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-400 text-3xl font-black mx-auto mb-8 shadow-2xl transition-transform group-hover:scale-110">
                                            <img src={coin.large} className='h-12 w-12 rounded-full' alt="" />
                                        </div>
                                        <h4 className="text-2xl font-black italic mb-2 tracking-tighter uppercase underline decoration-emerald-500/30 underline-offset-8">{coin.name}</h4>
                                        <p className="text-neutral-500 font-bold text-xs tracking-widest mb-8">{coin.symbol}</p>
                                        <div className="flex justify-between items-center px-4 py-3 bg-white/5 rounded-2xl">
                                            <span className="text-[10px] font-black text-neutral-500 uppercase">Price</span>
                                            <span className="text-sm font-bold">$7.28</span>
                                        </div>
                                    </Link>
                                </div>
                            )
                        })
                    }

                    {/* <!-- Result Card 2 --> */}
                    <div className="p-10 rounded-[3rem] glass border-transparent hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-500 group cursor-pointer text-center">
                        <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center text-blue-400 text-3xl font-black mx-auto mb-8 shadow-2xl transition-transform group-hover:scale-110">A</div>
                        <h4 className="text-2xl font-black italic mb-2 tracking-tighter uppercase underline decoration-blue-500/30 underline-offset-8">AVALANCHE</h4>
                        <p className="text-neutral-500 font-bold text-xs tracking-widest mb-8">AVAX / SUBNETS</p>
                        <div className="flex justify-between items-center px-4 py-3 bg-white/5 rounded-2xl">
                            <span className="text-[10px] font-black text-neutral-500 uppercase">Price</span>
                            <span className="text-sm font-bold">$34.90</span>
                        </div>
                    </div>

                    {/* <!-- Result Card 3 --> */}
                    <div className="p-10 rounded-[3rem] glass border-transparent hover:border-orange-500/30 hover:bg-white/[0.04] transition-all duration-500 group cursor-pointer text-center">
                        <div className="w-20 h-20 bg-orange-500/10 rounded-3xl flex items-center justify-center text-orange-400 text-3xl font-black mx-auto mb-8 shadow-2xl transition-transform group-hover:scale-110">L</div>
                        <h4 className="text-2xl font-black italic mb-2 tracking-tighter uppercase underline decoration-orange-500/30 underline-offset-8">CHAINLINK</h4>
                        <p className="text-neutral-500 font-bold text-xs tracking-widest mb-8">LINK / ORACLES</p>
                        <div className="flex justify-between items-center px-4 py-3 bg-white/5 rounded-2xl">
                            <span className="text-[10px] font-black text-neutral-500 uppercase">Price</span>
                            <span className="text-sm font-bold">$18.42</span>
                        </div>
                    </div>

                    {/* <!-- Result Card 4 --> */}
                    <div className="p-10 rounded-[3rem] glass border-transparent hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all duration-500 group cursor-pointer text-center">
                        <div className="w-20 h-20 bg-neutral-900 rounded-3xl flex items-center justify-center text-neutral-400 text-3xl font-black mx-auto mb-8 shadow-2xl transition-transform group-hover:scale-110">M</div>
                        <h4 className="text-2xl font-black italic mb-2 tracking-tighter uppercase underline decoration-neutral-500/30 underline-offset-8">MONERO</h4>
                        <p className="text-neutral-500 font-bold text-xs tracking-widest mb-8">XMR / PRIVACY</p>
                        <div className="flex justify-between items-center px-4 py-3 bg-white/5 rounded-2xl">
                            <span className="text-[10px] font-black text-neutral-500 uppercase">Price</span>
                            <span className="text-sm font-bold">$121.50</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SearchPage
