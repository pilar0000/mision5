// Hooks de React.

import { useState, useEffect } from "react";


// Componentes de AstroTravel.

import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { Destinos } from "./components/Destinos.jsx";


function App() {

  // Recuperamos el tema guardado.
  // Por defecto utilizamos el modo oscuro.

  const [modoOscuro, setModoOscuro] =
    useState(() => {

      const temaGuardado =
        localStorage.getItem("astrotravel-tema");

      return temaGuardado !== "claro";

    });


  // Guardamos la preferencia del usuario
  // cada vez que cambia el tema.

  useEffect(() => {

    localStorage.setItem(
      "astrotravel-tema",
      modoOscuro ? "oscuro" : "claro"
    );

  }, [modoOscuro]);


  // Alternamos entre los dos temas.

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

          {/* Portada principal */}

          <Hero />


          {/* Listado de destinos espaciales */}

          <Destinos />


          {/* Secciones que completaremos
              en la siguiente fase. */}

          <section

            id="experiencia"

            className="py-seccion px-6
                       text-center scroll-mt-24"

          >

            <h2 className="text-3xl font-bold">

              Próximamente: nuestra experiencia

            </h2>

          </section>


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