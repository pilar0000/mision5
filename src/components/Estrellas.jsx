// Generamos 45 estrellas con diferentes
// posiciones, tamaños y retrasos de animación.
//
// Utilizamos operaciones matemáticas para que
// las posiciones sean siempre las mismas.

const estrellas = Array.from(
  { length: 45 },
  (_, indice) => ({

    id: indice,

    izquierda: `${(indice * 37 + 13) % 100}%`,

    arriba: `${(indice * 23 + 7) % 100}%`,

    tamano: `${1 + indice % 3}px`,

    retraso: `${(indice % 8) * 0.5}s`

  })
);


export function Estrellas() {

  return (

    <div
      aria-hidden="true"
      className="absolute inset-0
                 overflow-hidden
                 pointer-events-none"
    >

      {estrellas.map((estrella) => (

        <span
          key={estrella.id}

          className="absolute rounded-full
                     bg-white opacity-50
                     motion-safe:animate-brillar"

          style={{

            left: estrella.izquierda,

            top: estrella.arriba,

            width: estrella.tamano,

            height: estrella.tamano,

            animationDelay: estrella.retraso

          }}

        />

      ))}

    </div>

  );

}