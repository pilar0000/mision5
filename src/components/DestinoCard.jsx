// Componente reutilizable que representa
// un destino espacial.
//
// Recibe toda la información mediante
// la prop destino.

export function DestinoCard({ destino }) {

  return (

    <article className="group relative
                        flex flex-col
                        overflow-hidden
                        rounded-3xl
                        bg-white
                        dark:bg-nebulosa
                        border border-slate-200
                        dark:border-white/10
                        shadow-lg
                        hover:shadow-xl
                        hover:border-galaxia
                        motion-safe:hover:-translate-y-2
                        transition-all duration-300
                        motion-reduce:transition-none">


      {/* Imagen del destino */}

      <div className="relative h-56
                      overflow-hidden
                      bg-espacio">

        <img

          src={destino.imagen}

          alt={`Vista de ${destino.nombre}`}

          loading="lazy"

          className="w-full h-full
                     object-cover
                     motion-safe:group-hover:scale-110
                     transition-transform
                     duration-500
                     motion-reduce:transition-none"

        />


        {/* Degradado sobre la imagen
            para facilitar la lectura. */}

        <div className="absolute inset-0
                        bg-linear-to-t
                        from-black/70
                        to-transparent"
             aria-hidden="true">
        </div>


        {/* Número de misión */}

        <span className="absolute bottom-4 left-5
                         text-white text-xs
                         font-bold tracking-widest">

          {destino.mision}

        </span>


        {/* Mostramos esta etiqueta únicamente
            si el destino es destacado. */}

        {destino.destacado && (

          <span className="absolute top-4 right-4
                           rounded-full
                           px-3 py-1
                           bg-violeta text-white
                           text-xs font-bold">

            ★ RECOMENDADO

          </span>

        )}

      </div>


      {/* Información del destino */}

      <div className="p-6 flex flex-col
                      grow">

        <p className="text-sm font-bold
                      text-violeta
                      dark:text-galaxia">

          {destino.subtitulo}

        </p>


        <h3 className="mt-2 text-3xl
                       font-titulos font-bold">

          {destino.nombre}

        </h3>


        <p className="mt-4 leading-relaxed
                      text-slate-600
                      dark:text-slate-300">

          {destino.descripcion}

        </p>


        {/* Grid de características.

            Utilizamos dos columnas
            para organizar la información. */}

        <div className="mt-6 grid
                        grid-cols-2 gap-3">


          <div className="rounded-xl p-3
                          bg-lunar
                          dark:bg-espacio/60">

            <p className="text-xs
                          text-slate-600
                          dark:text-slate-400">

              DURACIÓN

            </p>

            <p className="mt-1 text-sm font-bold">

              {destino.duracion}

            </p>

          </div>


          <div className="rounded-xl p-3
                          bg-lunar
                          dark:bg-espacio/60">

            <p className="text-xs
                          text-slate-600
                          dark:text-slate-400">

              DISTANCIA

            </p>

            <p className="mt-1 text-sm font-bold">

              {destino.distancia}

            </p>

          </div>


        </div>


        {/* Nivel de dificultad */}

        <p className="mt-4 mb-6 text-sm
                      text-slate-600
                      dark:text-slate-300">

          Nivel:{" "}

          <strong>

            {destino.dificultad}

          </strong>

        </p>


        {/* mt-auto empuja el precio
            hacia la parte inferior.

            Así las tarjetas mantienen
            los botones alineados aunque
            sus descripciones sean distintas. */}

        <div className="mt-auto pt-5
                        border-t border-slate-200
                        dark:border-white/10">

          <p className="text-xs
                        text-slate-600
                        dark:text-slate-400">

            PRECIO DESDE

          </p>


          <p className="mt-1 text-3xl
                        font-bold text-violeta
                        dark:text-galaxia">

            {destino.precio}

          </p>


          <a

            href="#reservas"

            className="mt-5 block w-full
                       text-center rounded-xl
                       px-5 py-3
                       bg-violeta text-white
                       font-bold
                       hover:bg-violet-700
                       transition-colors
                       focus-visible:ring-2
                       focus-visible:ring-estelar"

          >

            Explorar misión →

          </a>

        </div>

      </div>

    </article>

  );

}