import { useState } from 'react'
import { Routes, Route } from "react-router";

import './App.css'

import Nav from "./components/NavBar.jsx"
import Prod from "./pages/Products.jsx"
import Abo from "./pages/about_us/About.jsx"
import Registro from "./pages/Registro.jsx";

function App() {


  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/products" element={<Prod/>} />
<<<<<<< HEAD
        
=======
        <Route path="/registro" element={<Registro />} />
        <Route path="/about_us/about" element={<Abo/>} />

>>>>>>> f7e6052a78709e82f1e9d8a3a334ae53f742219f
      </Routes>
      
    </>
  )
}

export default App

