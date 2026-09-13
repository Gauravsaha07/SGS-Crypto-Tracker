import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import TrendingCoins from './pages/TrendingCoins'
import SearchPage from './pages/SearchPage'
import CoinDetails from './pages/CoinDetails'

const App = () => {




  return (
    <Router>
      <div className="bg-black text-white selection:bg-emerald-500/30 overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/trending' element={<TrendingCoins />} />
          <Route path='/search' element={<SearchPage />} />
          <Route path='/coin/:cid' element={<CoinDetails />} />
        </Routes>
        <Footer />

      </div>
    </Router>
  )
}

export default App
