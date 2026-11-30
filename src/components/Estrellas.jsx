// Generamos 100 estrellas con diferentes
// posiciones, tamaños, colores y retrasos.

const estrellas = Array.from(
  { length: 100 },
  (_, indice) => ({

    id: indice,

    izquierda: `${(indice * 37 + 13) % 101}%`,

    arriba: `${(indice * 23 + 7) % 97}%`,

    tamano: `${2 + indice % 4}px`,

    retraso: `${(indice % 10) * -0.5}s`,

    color: indice % 3 === 0
      ? "#a78bfa"
      : "#ffffff"

  })
);


export function Estrellas() {

  return (

    <div
      aria-hidden="true"

      className="absolute inset-0 z-10
                 overflow-hidden
                 pointer-events-none"
    >

      {estrellas.map((estrella) => (

        <span
          key={estrella.id}

          className="absolute rounded-full
                     opacity-80
                     motion-safe:animate-brillar"

          style={{

            left: estrella.izquierda,

            top: estrella.arriba,

            width: estrella.tamano,

            height: estrella.tamano,

            backgroundColor: estrella.color,

            boxShadow: `0 0 8px ${estrella.color}`,

            animationDelay: estrella.retraso

          }}

        />

      ))}

    </div>

  );

}