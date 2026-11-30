import {
  ArrowRight,
  ChevronDown,
  Orbit,
  Rocket
} from "lucide-react";

import { Estrellas } from "./Estrellas.jsx";


export function Hero() {

  return (

    <section
      id="inicio"
      className="relative overflow-hidden
                 bg-espacio text-white scroll-mt-24"
    >

      {/* Imagen y degradado de fondo */}

      <div
        aria-hidden="true"
        className="absolute inset-0
                   bg-[url('/images/hero-espacio.jpg')]
                   bg-cover bg-center opacity-50"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0
                   bg-linear-to-r from-espacio
                   via-espacio/80 to-espacio/30"
      />

      {/* Fondo de estrellas animadas */}

      <Estrellas />


      {/* Grid principal del Hero */}

      <div className="relative z-20 max-w-7xl mx-auto
                      px-6 lg:px-10
                      py-24 md:py-32 lg:py-40
                      grid grid-cols-1 lg:grid-cols-2
                      items-center gap-12">


        {/* Columna izquierda: presentación */}

        <div className="motion-safe:animate-entrada">

          <div className="inline-flex items-center gap-2
                          px-4 py-2 rounded-full
                          border border-galaxia/40
                          bg-violeta/20 text-galaxia
                          text-xs font-bold tracking-widest">

            <Orbit size={16} aria-hidden="true" />

            EL FUTURO COMIENZA AQUÍ

          </div>


          <h1 className="mt-8 font-titulos font-bold
                         text-5xl md:text-6xl lg:text-7xl
                         leading-tight tracking-tight">

            Explora más allá

            <span className="block bg-linear-to-r
                             from-galaxia to-estelar
                             bg-clip-text text-transparent">

              de la Tierra.

            </span>

          </h1>


          <p className="mt-6 max-w-xl
                        text-lg md:text-xl
                        leading-relaxed text-slate-300">

            Descubre nuevos mundos, contempla
            el universo desde otra perspectiva
            y vive una aventura que nunca olvidarás.

          </p>


          {/* Botones responsive */}

          <div className="mt-10 flex flex-col
                          sm:flex-row gap-4">

            <a
              href="#destinos"
              className="inline-flex items-center
                         justify-center gap-3
                         px-8 py-4 rounded-full
                         bg-violeta text-white font-bold
                         hover:bg-violet-700
                         transition-colors
                         focus-visible:ring-2
                         focus-visible:ring-estelar"
            >

              Explorar destinos

              <ArrowRight
                size={20}
                aria-hidden="true"
              />

            </a>


            <a
              href="#experiencia"
              className="px-8 py-4 rounded-full
                         border border-white/30
                         text-center font-medium
                         hover:bg-white/10
                         transition-colors"
            >

              Descubre la experiencia

            </a>

          </div>


          <div className="mt-10 flex flex-wrap
                          gap-x-6 gap-y-3
                          text-sm text-slate-300">

            <span>✦ Turismo espacial</span>

            <span>✦ Experiencias exclusivas</span>

            <span>✦ Nuevos horizontes</span>

          </div>

        </div>


        {/* Columna derecha: centro de misiones */}

        <aside className="w-full max-w-sm mx-auto
                          lg:mx-0 lg:justify-self-end
                          rounded-3xl p-6
                          border border-white/20
                          bg-white/10 backdrop-blur-md
                          motion-safe:animate-entrada">


          <div className="flex items-center
                          justify-between gap-3">

            <span className="text-xs tracking-widest
                             text-galaxia">

              CENTRO DE MISIONES

            </span>

            <span className="size-3 rounded-full
                             bg-estelar
                             motion-safe:animate-pulse"
                  aria-hidden="true"
            />

          </div>


          {/* Planeta construido con Tailwind */}

          <div
            aria-hidden="true"
            className="relative h-56 flex
                       items-center justify-center"
          >

            {/* Movimiento del planeta y sus anillos */}

            <div className="relative size-40
                            motion-safe:animate-flotar">

              {/* Esfera principal */}

              <div className="absolute inset-0
                              rounded-full bg-linear-to-br
                              from-violet-200
                              via-violeta
                              to-nebulosa
                              shadow-[0_0_60px_#7c3aed88]"
              />

              {/* Anillo orbital */}

              <div className="absolute top-1/2 left-1/2
                              w-56 h-12
                              -translate-x-1/2
                              -translate-y-1/2
                              -rotate-25
                              rounded-[100%]
                              border-2 border-galaxia/70"
              />

              {/* Segundo anillo */}

              <div className="absolute top-1/2 left-1/2
                              w-64 h-16
                              -translate-x-1/2
                              -translate-y-1/2
                              -rotate-25
                              rounded-[100%]
                              border border-estelar/30"
              />

            </div>

          </div>


          <div className="text-center mb-8">

            <h2 className="text-2xl font-bold">

              Próxima aventura

            </h2>

            <p className="mt-2 text-slate-300">

              El universo te espera.

            </p>

          </div>


          <div className="border-t border-white/20
                          pt-5 flex justify-between gap-4">

            <div>

              <p className="text-xs text-slate-300">
                ESTADO
              </p>

              <p className="mt-1 text-estelar
                            font-bold flex items-center gap-2">

                <Rocket size={16} aria-hidden="true" />

                Preparado

              </p>

            </div>


            <div className="text-right">

              <p className="text-xs text-slate-300">
                MISIÓN
              </p>

              <p className="mt-1 font-bold">
                AT-001
              </p>

            </div>

          </div>

        </aside>

      </div>


      {/* Indicador para continuar hacia los destinos */}

      <a
        href="#destinos"
        aria-label="Desplazarse hacia los destinos"
        className="relative mx-auto mb-8
                   w-fit flex flex-col items-center gap-2
                   text-slate-300 hover:text-estelar
                   transition-colors"
      >

        <span className="text-xs tracking-widest">

          SIGUE EXPLORANDO

        </span>

        <ChevronDown
          size={24}
          className="motion-safe:animate-desplazar"
          aria-hidden="true"
        />

      </a>

    </section>

  );

}