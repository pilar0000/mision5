// Importamos los iconos que utilizaremos.

import {
  Rocket,
  ArrowRight,
  Sparkles
} from "lucide-react";


export function Reserva() {

  return (

    <section
      id="reservas"

      className="py-seccion px-6
                 lg:px-10 scroll-mt-24"
    >

      <div className="relative max-w-7xl
                      mx-auto overflow-hidden
                      rounded-3xl
                      bg-espacio text-white
                      border border-galaxia/30
                      shadow-xl">


        {/* Elementos decorativos del fondo */}

        <div
          aria-hidden="true"

          className="absolute -top-32 -left-20
                     size-96 rounded-full
                     bg-violeta/30 blur-3xl"
        />


        <div
          aria-hidden="true"

          className="absolute -bottom-32 -right-20
                     size-96 rounded-full
                     bg-estelar/20 blur-3xl"
        />


        {/* Contenido principal.
            Relative lo sitúa por encima
            de los elementos decorativos. */}

        <div className="relative max-w-3xl
                        mx-auto text-center
                        px-6 py-16 md:py-24">


          {/* Icono principal */}

          <div className="mx-auto size-20
                          rounded-3xl
                          flex items-center
                          justify-center
                          bg-violeta/20
                          border border-galaxia/30
                          text-galaxia">

            <Rocket
              size={38}
              aria-hidden="true"
            />

          </div>


          {/* Etiqueta superior */}

          <p className="mt-8 text-sm
                        font-bold tracking-widest
                        text-galaxia">

            TU CUENTA ATRÁS COMIENZA AQUÍ

          </p>


          {/* Título responsive */}

          <h2 className="mt-5 text-4xl
                         md:text-5xl lg:text-6xl
                         font-titulos font-bold
                         tracking-tight">

            ¿Preparado para

            <span className="block
                             bg-linear-to-r
                             from-galaxia
                             to-estelar
                             bg-clip-text
                             text-transparent">

              despegar?

            </span>

          </h2>


          <p className="mt-6 text-lg
                        md:text-xl
                        leading-relaxed
                        text-slate-300">

            El universo está lleno de
            posibilidades. Atrévete a descubrir
            nuevos horizontes y encuentra
            tu próxima aventura espacial.

          </p>


          {/* Llamada a la acción.

              Utilizamos un enlace porque
              navega hacia otra sección. */}

          <a

            href="#destinos"

            className="mt-10 inline-flex
                       items-center justify-center
                       gap-3 rounded-full
                       px-6 md:px-8 py-4
                       bg-violeta text-white
                       font-bold
                       hover:bg-violet-700
                       motion-safe:hover:scale-105
                       transition-all duration-300
                       motion-reduce:transition-none
                       focus-visible:ring-2
                       focus-visible:ring-estelar"

          >

            Encuentra tu próxima misión

            <ArrowRight
              size={20}
              className="shrink-0"
              aria-hidden="true"
            />

          </a>


          {/* Detalle decorativo inferior */}

          <div className="mt-10 flex
                          flex-wrap items-center
                          justify-center gap-3
                          text-sm text-slate-400">

            <Sparkles
              size={16}
              aria-hidden="true"
            />

            <span>Explora · Sueña · Descubre</span>

          </div>

        </div>

      </div>

    </section>

  );

}