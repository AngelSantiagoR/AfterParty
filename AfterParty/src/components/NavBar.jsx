import React, {useState, useEffect} from "react";
import { NavLink } from "react-router";

import "../styles/NavBar.css"

const PAGINAS = [
    {id: "inicio", label: "Inicio"},
    {id: "catalogo", label: "Catalogo"},
    {id: "nosotros", label: "Nosotros"},
    {id: "ayuda", label: "Ayuda"},
    {id: "registro", label: "Registro(Prueba)"}
    
]

export default function NavBar({items = PAGINAS}){
    const [menuResp, setMenuResp] = useState(false)
    
    const cerrarMenu = () => setMenuResp(false)

    return(
        <nav aria-label="Barra de Navegación" className="main-navbar"> 
            <div className= "interior-navbar">
                <NavLink to="/inicio" className="marca-navbar" onClick={cerrarMenu}>
                    <img src="./images/logo.png"/>
                    <h1 className="titulo-navbar">AfterParty</h1>
                </NavLink>
                
                <button type="button" className="navbar-boton-resp" 
                    aria-expanded = {menuResp} aria-controls= "lista-navbar"
                    aria-label={menuResp ? "Cerrar Menú" : "Abrir Menú"}
                    onClick={ () => setMenuResp(!menuResp)}>
                      {menuResp ? "☰" : "☰"}      
                </button>

                <ul id="lista-navbar" className={`lista-nav ${menuResp ? "menuResp-abierto": ""}`}>
                    {items.map((item) => (
                        <li key={item.id}>
                            <NavLink to={`/${item.id}`} 
                            onClick={cerrarMenu}
                            className={({estaActivo}) => `vinculo-navbar ${estaActivo ? "vinculo-navbar-activo" : ""}`}>
                            {item.label}
                            </NavLink>
                        </li>
                        
                    ))}
                </ul>

                <div className="iconos-navbar">
                    <button type="button" className="boton-icono" aria-label="Abrir carrito">
                        <img className="mini-icon" src="./images/carrito.png"/>
                    </button>

                    <NavLink to="/registro" aria-label="Registro" onClick={cerrarMenu}>
                        <img className="mini-icon" src="./images/iniciarSesion.png"/>
                    </NavLink>

                </div>
            
            </div>
            
        </nav>

    )
}