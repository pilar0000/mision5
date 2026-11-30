// Importamos useState para guardar
// el tema seleccionado por el usuario.

import { useState } from "react";


function App() {

  // Inicialmente mostramos el modo oscuro.

  const [modoOscuro, setModoOscuro] =
    useState(true);


  // Cambiamos el tema al pulsar el botón.

  function cambiarTema() {

    setModoOscuro(
      (temaAnterior) => !temaAnterior
    );

  }


  return (

    // Si modoOscuro es true, añadimos
    // la clase dark al contenedor.

    <div className={modoOscuro ? "dark" : ""}>

      <main className="min-h-screen flex flex-col
                       items-center justify-center
                       bg-lunar text-nebulosa
                       dark:bg-espacio dark:text-white
                       p-6 transition-colors duration-300">


        {/* Botón para comprobar el modo oscuro */}

        <button
          type="button"
          onClick={cambiarTema}

          className="mb-10 px-5 py-3 rounded-full
                     bg-nebulosa text-white
                     dark:bg-lunar dark:text-espacio
                     font-bold cursor-pointer
                     hover:opacity-80
                     focus-visible:ring-2
                     focus-visible:ring-violeta"
        >

          {modoOscuro
            ? "☀️ Modo claro"
            : "🌙 Modo oscuro"}

        </button>


        {/* Probamos nuestra animación personalizada.

            motion-safe permite aplicarla únicamente
            si el usuario no ha pedido reducir movimiento. */}

        <section className="text-center
                            motion-safe:animate-entrada">

          <span className="text-7xl">
            🚀
          </span>


          <h1 className="mt-6 text-4xl md:text-6xl
                         font-titulos font-bold
                         text-violeta dark:text-galaxia">

            AstroTravel

          </h1>


          <p className="mt-4 text-lg
                        text-slate-600 dark:text-slate-300">

            Tu próxima aventura está más allá de la Tierra.

          </p>


          <div className="mt-8 inline-block
                          rounded-full px-6 py-3
                          bg-violeta text-white
                          font-bold">

            Sistema de diseño preparado

          </div>

        </section>

      </main>

    </div>

  );

}

export default App;