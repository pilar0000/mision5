// Hooks de React.

import { useState, useEffect } from "react";


// Componentes de AstroTravel.

import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { Destinos } from "./components/Destinos.jsx";
import { Experiencia } from "./components/Experiencia.jsx";
import { Estadisticas } from "./components/Estadisticas.jsx";
import { Reserva } from "./components/Reserva.jsx";
import { Footer } from "./components/Footer.jsx";


function App() {

  // Recuperamos la preferencia del usuario.
  // El modo oscuro es el tema por defecto.

  const [modoOscuro, setModoOscuro] =
    useState(() => {

      const temaGuardado =
        localStorage.getItem("astrotravel-tema");

      return temaGuardado !== "claro";

    });


  // Guardamos la preferencia cada vez
  // que cambia el estado modoOscuro.

  useEffect(() => {

    localStorage.setItem(
      "astrotravel-tema",
      modoOscuro ? "oscuro" : "claro"
    );

  }, [modoOscuro]);


  // Función que alterna entre ambos temas.

  function cambiarTema() {

    setModoOscuro(
      (temaAnterior) => !temaAnterior
    );

  }


  return (

    // Activamos la variante dark de Tailwind
    // mediante la clase del contenedor padre.

    <div className={modoOscuro ? "dark" : ""}>

      <div className="min-h-screen
                      bg-lunar text-nebulosa
                      dark:bg-espacio dark:text-white
                      transition-colors duration-300
                      motion-reduce:transition-none">


        {/* Navegación y selector de tema */}

        <Navbar
          modoOscuro={modoOscuro}
          cambiarTema={cambiarTema}
        />


        {/* Contenido principal de la landing */}

        <main>

          <Hero />

          <Destinos />

          <Experiencia />

          <Estadisticas />

          <Reserva />

        </main>


        {/* Pie de página */}

        <Footer />

      </div>

    </div>

  );

}


export default App;