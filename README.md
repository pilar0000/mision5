
# 🚀 AstroTravel — M5

## Descripción del proyecto

AstroTravel es una landing page de una agencia ficticia de turismo
espacial, en la que el usuario puede descubrir diferentes destinos
del sistema solar, conocer sus características y explorar las
ventajas de viajar con la agencia.

Mi objetivo ha sido crear una página con una estética futurista,
visualmente atractiva y adaptable a diferentes dispositivos,
utilizando principalmente las utilidades de Tailwind CSS v4.

## Tecnologías utilizadas

- React: creación de componentes reutilizables.
- Vite: entorno de desarrollo y compilación.
- Tailwind CSS v4: diseño, responsive y sistema de estilos.
- Lucide React: iconos de la interfaz.
- JavaScript: lógica, estados y generación de contenido.
- localStorage: almacenamiento de la preferencia del tema.
- Git y GitHub: control de versiones.

## Instalación y ejecución

Instalar las dependencias:

    npm install

Arrancar el proyecto:

    npm run dev

Generar la versión de producción:

    npm run build

Comprobar el código:

    npm run lint

## Funcionalidades

- Diseño responsive siguiendo una estrategia mobile-first.
- Navegación fija y menú desplegable para móvil.
- Modo claro y oscuro.
- Persistencia del tema al recargar la página.
- Tarjetas reutilizables de destinos espaciales.
- Animaciones personalizadas.
- Fondo de estrellas animadas.
- Planeta decorativo construido mediante Tailwind.
- Navegación interna entre las distintas secciones.
- Adaptación a las preferencias de movimiento del usuario.

Los destinos, precios y viajes son ficticios. La sección de
reservas funciona como llamada a la acción y no realiza
contrataciones reales.

## Estructura del proyecto

    mision5/
    ├── public/
    │   ├── images/
    │   │   ├── hero-espacio.jpg
    │   │   ├── luna.jpg
    │   │   ├── marte.jpg
    │   │   └── saturno.jpg
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── Estrellas.jsx
    │   │   ├── Destinos.jsx
    │   │   ├── DestinoCard.jsx
    │   │   ├── Experiencia.jsx
    │   │   ├── Estadisticas.jsx
    │   │   ├── Reserva.jsx
    │   │   └── Footer.jsx
    │   ├── data/
    │   │   └── destinos.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── README.md

He dividido la página en componentes para que cada archivo tenga
una responsabilidad concreta y sea más sencillo mantener o
modificar el proyecto.

## Sistema de diseño

He utilizado la configuración CSS-first de Tailwind CSS v4,
mediante @import y @theme, sin necesidad de crear un archivo
tailwind.config.js.

Los colores personalizados definidos en @theme son:

| Token | Color | Uso |
|---|---|---|
| espacio | #080B1A | Fondo oscuro |
| nebulosa | #171D38 | Tarjetas y secciones |
| violeta | #7C3AED | Botones principales |
| galaxia | #A78BFA | Textos destacados |
| estelar | #22D3EE | Detalles luminosos |
| lunar | #F1F5F9 | Fondo del modo claro |

También he definido tipografías, espaciado y animaciones
personalizadas.

Esto permite utilizar clases como bg-espacio, text-galaxia,
bg-violeta o py-seccion sin repetir valores constantemente.

## Diseño responsive

He seguido una estrategia mobile-first, utilizando primero
las clases para dispositivos móviles y aplicando posteriormente
los breakpoints de Tailwind.

En la sección de destinos:

- Móvil: una columna.
- Tablet: dos columnas.
- Escritorio: tres columnas.

Para distribuir las secciones y tarjetas he utilizado Grid.
Para alinear botones, iconos y elementos de navegación he
utilizado principalmente Flexbox.

He comprobado el funcionamiento en resoluciones de 360 px,
768 px y 1280 px.

## Modo oscuro

El modo oscuro se controla desde App.jsx mediante useState.

La función cambiarTema invierte el estado y añade o elimina
la clase dark del contenedor principal.

En index.css he personalizado la variante dark mediante
@custom-variant para controlar el tema manualmente.

También utilizo useEffect y localStorage para guardar
la preferencia del usuario y recuperarla al recargar.

## Animaciones — Bonus

He definido animaciones personalizadas mediante @keyframes
y las he registrado dentro de @theme:

- animate-entrada: aparición progresiva del contenido.
- animate-flotar: movimiento vertical del planeta.
- animate-brillar: cambio de intensidad de las estrellas.
- animate-desplazar: movimiento del indicador de scroll.

Utilizo motion-safe para respetar las preferencias de los
usuarios que necesitan reducir las animaciones.

## Uso de IA

Durante el desarrollo he utilizado ChatGPT como herramienta
de apoyo para generar propuestas de diseño, desarrollar
componentes, comentar el código y resolver problemas.

He realizado manualmente la integración de los archivos,
la selección de imágenes, las pruebas en el navegador,
la comprobación del responsive y los commits.

He verificado el resultado mediante la ejecución del proyecto,
la revisión visual de las secciones y las comprobaciones
de compilación y lint.

## Autopsia

### Decisión 1: Controlar manualmente el modo oscuro

Una de las decisiones que tomé fue permitir que el usuario
pudiera elegir entre modo claro y oscuro mediante un botón.

La alternativa era utilizar únicamente las preferencias
de color del sistema operativo.

Descarté esa opción porque quería que el usuario pudiera
elegir el tema independientemente de su configuración.

Por ello, utilizo useState para controlar el estado,
@custom-variant para activar dark mediante una clase y
localStorage para conservar la elección.

### Decisión 2: Generar las estrellas mediante JavaScript

Inicialmente, las estrellas eran demasiado pequeñas y apenas
se distinguían sobre la imagen de fondo.

Una alternativa era utilizar únicamente una fotografía
estática del espacio o una animación externa.

Decidí generar las estrellas mediante Array.from() y
renderizarlas con map(), asignando diferentes posiciones,
tamaños, colores y retrasos de animación.

Además, aumenté la cantidad de estrellas de 45 a 100 y
organicé las capas mediante z-index.

Esta solución permite personalizar el efecto, mantener
la identidad visual del proyecto y utilizar nuestras propias
animaciones de Tailwind sin instalar más dependencias.

Como limitación, generar muchos elementos animados puede
aumentar el coste de renderizado, por lo que he limitado
su cantidad.