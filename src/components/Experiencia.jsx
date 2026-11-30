// Importamos los iconos que necesitamos.
// Cada icono funciona como un componente React.

import {
  ShieldCheck,
  GraduationCap,
  Sparkles,
  Earth
} from "lucide-react";


// Información de las ventajas de AstroTravel.
// Separamos los datos de la presentación
// para evitar repetir código.

const ventajas = [

  {
    id: 1,
    icono: ShieldCheck,
    titulo: "Seguridad espacial",
    descripcion:
      "Tecnología de última generación y protocolos diseñados para protegerte durante toda la misión."
  },

  {
    id: 2,
    icono: GraduationCap,
    titulo: "Entrenamiento especializado",
    descripcion:
      "Prepárate física y mentalmente con un programa de formación inspirado en los astronautas."
  },

  {
    id: 3,
    icono: Sparkles,
    titulo: "Comodidad premium",
    descripcion:
      "Disfruta de instalaciones futuristas y una experiencia diseñada para hacer inolvidable cada momento."
  },

  {
    id: 4,
    icono: Earth,
    titulo: "Perspectivas únicas",
    descripcion:
      "Contempla nuestro planeta desde el espacio y descubre el universo desde una nueva perspectiva."
  }

];


export function Experiencia() {

  return (

    <section
      id="experiencia"

      className="py-seccion px-6 lg:px-10
                 bg-white dark:bg-nebulosa
                 scroll-mt-24"
    >

      <div className="max-w-7xl mx-auto">

        {/* Cabecera de la sección */}

        <div className="max-w-3xl mx-auto
                        text-center mb-14">

          <p className="text-sm font-bold
                        tracking-widest
                        text-violeta
                        dark:text-galaxia">

            MUCHO MÁS QUE UN VIAJE

          </p>

          <h2 className="mt-4 text-4xl
                         md:text-5xl
                         font-titulos font-bold
                         tracking-tight">

            Una experiencia de

            <span className="text-violeta
                             dark:text-galaxia">

              {" "}otro mundo.

            </span>

          </h2>

          <p className="mt-5 text-lg
                        leading-relaxed
                        text-slate-600
                        dark:text-slate-300">

            Cada detalle está pensado para
            transformar tu viaje espacial
            en una experiencia extraordinaria.

          </p>

        </div>


        {/* Grid responsive:
            móvil: 1 columna.
            tablet: 2 columnas.
            escritorio: 4 columnas. */}

        <div className="grid grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-4 gap-6">

          {ventajas.map((ventaja) => {

            // Guardamos el componente del icono.
            // La mayúscula permite utilizarlo
            // como componente dentro de JSX.

            const Icono = ventaja.icono;

            return (

              <article
                key={ventaja.id}

                className="group rounded-3xl p-6
                           bg-lunar
                           dark:bg-espacio/60
                           border border-slate-200
                           dark:border-white/10
                           hover:border-galaxia
                           hover:shadow-lg
                           motion-safe:hover:-translate-y-1
                           transition-all duration-300
                           motion-reduce:transition-none"
              >

                {/* Contenedor del icono */}

                <div className="size-14 rounded-2xl
                                flex items-center
                                justify-center
                                bg-violeta/10
                                dark:bg-violeta/20
                                text-violeta
                                dark:text-galaxia
                                group-hover:bg-violeta
                                group-hover:text-white
                                transition-colors">

                  <Icono
                    size={28}
                    aria-hidden="true"
                  />

                </div>


                <h3 className="mt-6 text-xl
                               font-titulos
                               font-bold">

                  {ventaja.titulo}

                </h3>


                <p className="mt-3 text-sm
                              leading-relaxed
                              text-slate-600
                              dark:text-slate-300">

                  {ventaja.descripcion}

                </p>

              </article>

            );

          })}

        </div>

      </div>

    </section>

  );

}