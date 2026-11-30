// Componente principal de AstroTravel.
// Utilizamos clases de Tailwind directamente
// en los elementos mediante className.

function App() {

  return (

    <main className="min-h-screen flex flex-col
                     items-center justify-center
                     bg-slate-950 text-white p-6">

      <span className="text-7xl mb-6">
        🚀
      </span>

      <h1 className="text-4xl md:text-6xl
                     font-bold text-violet-400">
        AstroTravel
      </h1>

      <p className="mt-4 text-lg
                    text-slate-300 text-center">
        Tu próxima aventura está más allá de la Tierra.
      </p>

      <span className="mt-8 px-6 py-3
                       bg-violet-600 rounded-full
                       font-bold">
        Sistema preparado para despegar
      </span>

    </main>

  );
}

export default App;