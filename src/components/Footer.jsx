// Iconos utilizados en el footer.

import {
  Rocket,
  Globe,
  ArrowUp
} from "lucide-react";


// Enlaces internos de navegación.

const enlaces = [

  { nombre: "Inicio", destino: "#inicio" },

  { nombre: "Destinos", destino: "#destinos" },

  { nombre: "Experiencia", destino: "#experiencia" },

  { nombre: "Reservas", destino: "#reservas" }

];


// Información sobre los destinos.

const destinosFooter = [

  "La Luna",
  "Marte",
  "Saturno"

];


export function Footer() {

  return (

    <footer className="bg-white
                       dark:bg-nebulosa
                       border-t border-slate-200
                       dark:border-white/10
                       px-6 lg:px-10
                       pt-16 pb-8">

      <div className="max-w-7xl mx-auto">


        {/* Grid principal del footer.

            Móvil: una columna.
            Tablet y escritorio: tres columnas. */}

        <div className="grid grid-cols-1
                        md:grid-cols-3 gap-10">


          {/* Primera columna: marca */}

          <div>

            <a
              href="#inicio"

              className="inline-flex
                         items-center gap-3"
            >

              <span className="size-11
                               rounded-xl
                               bg-violeta text-white
                               flex items-center
                               justify-center">

                <Rocket
                  size={23}
                  aria-hidden="true"
                />

              </span>


              <span className="text-2xl
                               font-titulos
                               font-bold">

                Astro<span className="text-violeta
                                      dark:text-galaxia">

                  Travel

                </span>

              </span>

            </a>


            <p className="mt-5 max-w-sm
                          text-sm leading-relaxed
                          text-slate-600
                          dark:text-slate-300">

              Más allá de los límites de la Tierra.
              Una nueva forma de explorar,
              descubrir y soñar con el universo.

            </p>


            <div className="mt-5 flex
                            items-center gap-2
                            text-sm text-violeta
                            dark:text-galaxia">

              <Globe
                size={18}
                aria-hidden="true"
              />

              <span>Desde el planeta Tierra</span>

            </div>

          </div>


          {/* Segunda columna: navegación */}

          <div>

            <h2 className="font-bold text-lg
                           mb-5">

              Explora AstroTravel

            </h2>


            <ul className="flex flex-col gap-3">

              {enlaces.map((enlace) => (

                <li key={enlace.destino}>

                  <a
                    href={enlace.destino}

                    className="text-sm
                               text-slate-600
                               dark:text-slate-300
                               hover:text-violeta
                               dark:hover:text-galaxia
                               transition-colors"
                  >

                    {enlace.nombre}

                  </a>

                </li>

              ))}

            </ul>

          </div>


          {/* Tercera columna: destinos */}

          <div>

            <h2 className="font-bold text-lg
                           mb-5">

              Misiones espaciales

            </h2>


            <ul className="flex flex-col gap-3">

              {destinosFooter.map((destino) => (

                <li key={destino}>

                  <a
                    href="#destinos"

                    className="text-sm
                               text-slate-600
                               dark:text-slate-300
                               hover:text-violeta
                               dark:hover:text-galaxia
                               transition-colors"
                  >

                    {destino}

                  </a>

                </li>

              ))}

            </ul>

          </div>

        </div>


        {/* Parte inferior del footer */}

        <div className="mt-12 pt-6
                        border-t border-slate-200
                        dark:border-white/10
                        flex flex-col
                        md:flex-row
                        items-center
                        justify-between gap-5">


          <div className="text-center md:text-left
                          text-sm text-slate-600
                          dark:text-slate-400">

            <p>

              © 2026 AstroTravel.

            </p>

            <p className="mt-1">

              Proyecto académico · Web Development I

            </p>

          </div>


          {/* Enlace para volver al inicio */}

          <a

            href="#inicio"

            className="inline-flex
                       items-center gap-2
                       rounded-full px-5 py-3
                       bg-lunar
                       dark:bg-espacio
                       text-sm font-medium
                       hover:text-violeta
                       dark:hover:text-galaxia
                       transition-colors
                       focus-visible:ring-2
                       focus-visible:ring-violeta"

          >

            Volver arriba

            <ArrowUp
              size={18}
              aria-hidden="true"
            />

          </a>

        </div>

      </div>

    </footer>

  );

}