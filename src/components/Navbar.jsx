// El Navbar recibe el tema actual y la función
// que permite cambiarlo mediante props.

import { useState } from "react";


export function Navbar({
  modoOscuro,
  cambiarTema
}) {

  // Controlamos si el menú móvil está abierto.
  const [menuAbierto, setMenuAbierto] =
    useState(false);


  // Enlaces de navegación de la landing.
  const enlaces = [
    { nombre: "Inicio", destino: "#inicio" },
    { nombre: "Destinos", destino: "#destinos" },
    { nombre: "Experiencia", destino: "#experiencia" },
    { nombre: "Reservas", destino: "#reservas" }
  ];


  return (

    <header className="sticky top-0 z-50
                       border-b border-slate-200
                       dark:border-white/10
                       bg-white/90
                       dark:bg-espacio/90
                       backdrop-blur-xl">

      <nav className="max-w-7xl mx-auto
                      px-5 lg:px-10 py-5
                      flex items-center
                      justify-between gap-4">

        {/* Identidad de la marca */}

        <a
          href="#inicio"
          className="flex items-center gap-3"
        >

          <span className="size-10 rounded-xl
                           bg-violeta text-white
                           flex items-center
                           justify-center text-xl">
            ✦
          </span>

          <span className="font-titulos
                           font-bold text-xl
                           tracking-tight">

            Astro<span className="text-violeta
                                  dark:text-galaxia">
              Travel
            </span>

          </span>

        </a>


        {/* Navegación de escritorio.
            Está oculta en móvil y se muestra
            a partir del breakpoint md. */}

        <div className="hidden md:flex
                        items-center gap-6 lg:gap-8">

          {enlaces.map((enlace) => (

            <a
              key={enlace.destino}
              href={enlace.destino}

              className="text-sm font-medium
                         text-slate-600
                         dark:text-slate-300
                         hover:text-violeta
                         dark:hover:text-galaxia
                         transition-colors"
            >

              {enlace.nombre}

            </a>

          ))}

        </div>


        {/* Botones de la derecha */}

        <div className="flex items-center gap-3">

          {/* Cambio de tema */}

          <button
            type="button"
            onClick={cambiarTema}

            aria-label={
              modoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }

            className="size-11 rounded-full
                       flex items-center
                       justify-center
                       bg-slate-100
                       dark:bg-nebulosa
                       hover:bg-violeta/20
                       cursor-pointer
                       focus-visible:ring-2
                       focus-visible:ring-violeta"
          >

            {modoOscuro ? "☀️" : "🌙"}

          </button>


          {/* Botón visible únicamente
              en pantallas pequeñas */}

          <button
            type="button"

            onClick={() =>
              setMenuAbierto(!menuAbierto)
            }

            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label="Abrir o cerrar menú"

            className="md:hidden size-11
                       rounded-xl text-xl
                       bg-slate-100
                       dark:bg-nebulosa
                       cursor-pointer
                       focus-visible:ring-2
                       focus-visible:ring-violeta"
          >

            {menuAbierto ? "✕" : "☰"}

          </button>

        </div>

      </nav>


      {/* Menú desplegable para móvil */}

      {menuAbierto && (

        <div
          id="menu-movil"

          className="md:hidden px-6 pb-6
                     flex flex-col gap-4
                     border-t border-slate-200
                     dark:border-white/10"
        >

          {enlaces.map((enlace) => (

            <a
              key={enlace.destino}
              href={enlace.destino}

              onClick={() =>
                setMenuAbierto(false)
              }

              className="pt-4 font-medium
                         hover:text-violeta
                         dark:hover:text-galaxia"
            >

              {enlace.nombre}

            </a>

          ))}

        </div>

      )}

    </header>

  );

}