import { useState } from "react";

import {
  Rocket,
  Sun,
  Moon,
  Menu,
  X
} from "lucide-react";


export function Navbar({ modoOscuro, cambiarTema }) {

  // Estado del menú desplegable móvil.

  const [menuAbierto, setMenuAbierto] =
    useState(false);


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
                       bg-white/90 dark:bg-espacio/90
                       backdrop-blur-xl">

      <nav className="max-w-7xl mx-auto
                      px-5 lg:px-10 py-5
                      flex items-center
                      justify-between gap-4">


        {/* Logotipo */}

        <a
          href="#inicio"
          className="flex items-center gap-3"
        >

          <span className="size-10 rounded-xl
                           bg-violeta text-white
                           flex items-center justify-center">

            <Rocket size={23} aria-hidden="true" />

          </span>

          <span className="font-titulos font-bold
                           text-xl tracking-tight">

            Astro<span className="text-violeta
                                  dark:text-galaxia">

              Travel

            </span>

          </span>

        </a>


        {/* Navegación de escritorio */}

        <div className="hidden md:flex
                        items-center gap-6 lg:gap-8">

          {enlaces.map((enlace) => (

            <a
              key={enlace.destino}
              href={enlace.destino}
              className="text-sm font-medium
                         text-slate-600 dark:text-slate-300
                         hover:text-violeta
                         dark:hover:text-galaxia
                         transition-colors"
            >

              {enlace.nombre}

            </a>

          ))}

        </div>


        {/* Controles del Navbar */}

        <div className="flex items-center gap-3">

          {/* Selector de tema */}

          <button
            type="button"
            onClick={cambiarTema}

            aria-label={
              modoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }

            className="size-11 rounded-full
                       flex items-center justify-center
                       bg-slate-100 dark:bg-nebulosa
                       hover:bg-violeta/20
                       cursor-pointer
                       focus-visible:ring-2
                       focus-visible:ring-violeta"
          >

            {modoOscuro
              ? <Sun size={21} aria-hidden="true" />
              : <Moon size={21} aria-hidden="true" />
            }

          </button>


          {/* Botón del menú móvil */}

          <button
            type="button"

            onClick={() =>
              setMenuAbierto(anterior => !anterior)
            }

            aria-expanded={menuAbierto}
            aria-controls="menu-movil"

            aria-label={
              menuAbierto
                ? "Cerrar menú"
                : "Abrir menú"
            }

            className="md:hidden size-11 rounded-xl
                       flex items-center justify-center
                       bg-slate-100 dark:bg-nebulosa
                       cursor-pointer
                       focus-visible:ring-2
                       focus-visible:ring-violeta"
          >

            {menuAbierto
              ? <X size={23} aria-hidden="true" />
              : <Menu size={23} aria-hidden="true" />
            }

          </button>

        </div>

      </nav>


      {/* Menú móvil.
          hidden permite ocultarlo sin eliminar
          el elemento asociado a aria-controls. */}

      <div
        id="menu-movil"

        className={
          menuAbierto

            ? "md:hidden px-6 pb-6 flex flex-col gap-4 border-t border-slate-200 dark:border-white/10"

            : "hidden"
        }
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

    </header>

  );

}