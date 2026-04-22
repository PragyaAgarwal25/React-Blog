import React from 'react'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Home from './Component/Home';
import Navbar from './Component/Navbar';
import Bollywood from './Component/Bollywood';
import Hollywood from './Component/Hollywood';
import Technology from './Component/Technology';
import Fitness from './Component/Fitness';
import Food from './Component/Food';

const App = () => {
  return (
    <>
      <BrowserRouter>

        <Navbar/>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bollywood" element={<Bollywood />} />
          <Route path="/hollywood" element={<Hollywood />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/fitness" element={<Fitness />} />
          <Route path="/food" element={<Food />} />
        </Routes>
      </BrowserRouter>

    </>


  )
}

export default App