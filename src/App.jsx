// Hooks de React.
import { useState, useEffect } from "react";

// Componentes de nuestra landing.
import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";


function App() {

  // Recuperamos el tema guardado.
  // Si no existe ninguno, empezamos
  // utilizando el modo oscuro.

  const [modoOscuro, setModoOscuro] =
    useState(() => {

      const temaGuardado =
        localStorage.getItem("astrotravel-tema");

      return temaGuardado !== "claro";

    });


  // Guardamos la preferencia del usuario
  // cada vez que cambia el tema.
  //
  // localStorage es un sistema externo
  // a React, por eso utilizamos useEffect.

  useEffect(() => {

    localStorage.setItem(
      "astrotravel-tema",
      modoOscuro ? "oscuro" : "claro"
    );

  }, [modoOscuro]);


  // Invertimos el tema seleccionado.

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

        {/* Pasamos el estado del tema
            y su función mediante props. */}

        <Navbar
          modoOscuro={modoOscuro}
          cambiarTema={cambiarTema}
        />


        <main>

          <Hero />

          {/* En las próximas fases
              añadiremos estas secciones. */}

          <section
            id="destinos"
            className="py-seccion px-6
                       text-center scroll-mt-24"
          >

            <h2 className="text-3xl font-bold">

              Próximamente: destinos espaciales

            </h2>

          </section>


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