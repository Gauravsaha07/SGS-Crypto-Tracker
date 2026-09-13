import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full z-[100] transition-all duration-500">
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                <Link to={"/"}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 via-purple-600 to-emerald-500 rounded-xl shadow-lg shadow-violet-500/20"></div>
                        <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">NEXGEN</span>
                    </div>
                </Link>

                <div className="flex items-center gap-10 text-[13px] font-bold tracking-widest text-neutral-400">
                    <Link to="/trending" className="hover:text-emerald-400 transition-all uppercase">Trending</Link>
                    <Link to="/search" className="hover:text-emerald-400 transition-all uppercase">Search</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
