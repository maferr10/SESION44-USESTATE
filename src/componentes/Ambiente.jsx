import { useState } from "react";
//cambiamos el entorno de oscuro a claro
 export function Ambiente (){
     const [oscuro,setOscuro]=useState(false)
    return(
        <div style={{
        backgroundColor: oscuro ? "black" : "white", // Fondo dinámico
        color: oscuro ? "white" : "black",           // Texto dinámico
        height: "100vh",                             // Toda la pantalla
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "all 0.3s ease"                  // Animación suave

      }}>
            <h1>Ambiente {oscuro ? "Oscuro" : "Claro"}</h1>
            <button onClick={()=> setOscuro (!oscuro)}style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
          backgroundColor: oscuro ? "white" : "black",
          color: oscuro ? "black" : "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "18px"
        }}>Cambio</button>
            </div>

    )
 }
