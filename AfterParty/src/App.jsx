import { useState } from 'react'
import { Routes, Route } from "react-router";

import './App.css'

import Nav from "./components/NavBar.jsx"
import Prod from "./pages/Products.jsx"
import Abo from "./pages/About.jsx"

function App() {


  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/products" element={<Prod/>} />
        
      </Routes>
      
    </>
  )
}

export default App
