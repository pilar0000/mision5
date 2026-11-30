// Importamos el array con la información
// de nuestros destinos.

import { destinos } from "../data/destinos.js";


// Importamos el componente reutilizable
// que representa cada tarjeta.

import { DestinoCard } from "./DestinoCard.jsx";


export function Destinos() {

  return (

    <section

      id="destinos"

      className="py-seccion px-6
                 lg:px-10 scroll-mt-24"

    >

      <div className="max-w-7xl mx-auto">


        {/* Cabecera de la sección */}

        <div className="max-w-2xl mx-auto
                        text-center mb-12">

          <p className="text-violeta
                        dark:text-galaxia
                        text-sm font-bold
                        tracking-widest">

            TU PRÓXIMA AVENTURA

          </p>


          <h2 className="mt-4 text-4xl
                         md:text-5xl
                         font-titulos font-bold
                         tracking-tight">

            El universo es tu destino.

          </h2>


          <p className="mt-5 text-lg
                        leading-relaxed
                        text-slate-600
                        dark:text-slate-300">

            Desde nuestro satélite natural
            hasta los impresionantes anillos
            de Saturno. Elige la misión que
            siempre has soñado.

          </p>

        </div>


        {/* GRID RESPONSIVE

            Móvil: una columna.
            Tablet: dos columnas.
            Escritorio: tres columnas.

            Las clases sin prefijo
            corresponden al diseño móvil. */}

        <div className="grid grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-3
                        gap-8">


          {/* Recorremos el array de destinos
              y generamos una tarjeta por cada uno.

              El id se utiliza como key estable. */}

          {destinos.map((destino) => (

            <DestinoCard

              key={destino.id}

              destino={destino}

            />

          ))}

        </div>


        {/* Aclaramos que se trata de
            una agencia ficticia. */}

        <p className="mt-10 text-center
                      text-sm text-slate-600
                      dark:text-slate-400">

          AstroTravel es un proyecto ficticio.
          Los viajes, precios y duraciones
          son ilustrativos.

        </p>

      </div>

    </section>

  );

}