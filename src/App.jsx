// Hooks de React.

import { useState, useEffect } from "react";


// Componentes de AstroTravel.

import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { Destinos } from "./components/Destinos.jsx";
import { Experiencia } from "./components/Experiencia.jsx";
import { Estadisticas } from "./components/Estadisticas.jsx";


function App() {

  // Recuperamos el tema guardado.
  // Por defecto utilizamos el modo oscuro.

  const [modoOscuro, setModoOscuro] =
    useState(() => {

      const temaGuardado =
        localStorage.getItem("astrotravel-tema");

      return temaGuardado !== "claro";

    });


  // Guardamos el tema seleccionado.

  useEffect(() => {

    localStorage.setItem(
      "astrotravel-tema",
      modoOscuro ? "oscuro" : "claro"
    );

  }, [modoOscuro]);


  // Alternamos entre modo claro y oscuro.

  function cambiarTema() {

    setModoOscuro(
      (temaAnterior) => !temaAnterior
    );

  }


  return (

    <div className={modoOscuro ? "dark" : ""}>

      <div className="min-h-screen
                      bg-lunar text-nebulosa
                      dark:bg-espacio dark:text-white
                      transition-colors duration-300
                      motion-reduce:transition-none">

        {/* Barra de navegación */}

        <Navbar
          modoOscuro={modoOscuro}
          cambiarTema={cambiarTema}
        />


        <main>

          {/* Portada */}

          <Hero />


          {/* Destinos espaciales */}

          <Destinos />


          {/* Ventajas de nuestra agencia */}

          <Experiencia />


          {/* Estadísticas ilustrativas */}

          <Estadisticas />


          {/* Sección provisional de reservas */}

          <section
            id="reservas"

            className="py-seccion px-6
                       text-center scroll-mt-24"
          >

            <h2 className="text-3xl font-bold">

              Próximamente: reservas

            </h2>

          </section>

        </main>

      </div>

    </div>

  );

}


export default App;