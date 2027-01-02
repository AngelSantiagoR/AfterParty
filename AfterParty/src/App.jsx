import { useState } from 'react'
import { Routes, Route } from "react-router";

//import './App.css'

import Nav from "./components/NavBar.jsx"
import Prod from "./pages/Products.jsx"
import Abo from "./pages/about_us/About.jsx"
import Registro from "./pages/Registro.jsx";

function App() {


  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/catalogo" element={<Prod/>} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/nosotros" element={<Abo/>} />

      </Routes>
      
    </>
  )
}

export default App

