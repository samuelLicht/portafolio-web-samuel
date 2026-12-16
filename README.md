# Portafolio Web Samuel

Este es mi portafolio web personal, creado para mostrar mis proyectos, habilidades y tecnologías como estudiante de Ingeniería de Sistemas.

## Demo en vivo

🔗 **[portafolio-web-samuel.vercel.app](https://portafolio-web-samuel.vercel.app/)**

## Descripción

El proyecto es una página web personal estática desarrollada con HTML, CSS y JavaScript, sin frameworks ni dependencias.

Abre en inglés y tiene un botón para verlo en español. Su objetivo es presentar mi perfil, mi ruta de aprendizaje, mi formación en AWS, mis tecnologías y mis proyectos destacados.

## Diseño

- Estilo editorial oscuro en negro, vino y crema, con colores y tipografías centralizados en `css/tokens.css`.
- Hero con el título "PORTAFOLIO" gigante que aparece letra por letra, foto con halo y escena 3D (partículas, anillo orbital y poliedros en alambre) hecha con three.js que reacciona al mouse y al scroll.
- Pantalla de carga con el SL rojo, una barra que se va llenando y hojas rojas cayendo, hecha en CSS y SVG (una sola vez por sesión; se puede saltar con clic o `Esc`).
- Animaciones al hacer scroll: títulos que suben letra por letra, texto que se ilumina al bajar, línea de proceso que se llena y parallax.
- Interacciones: tarjetas con inclinación 3D y luz que sigue al puntero, botones magnéticos, cursor personalizado y filtros en la sección de herramientas.
- Al elegir una sección en el menú, su título hace una ola y el panel se ilumina.
- Bilingüe: abre en inglés y un botón EN/ES en la barra de navegación pasa todo a español y de vuelta; la elección se recuerda en el navegador.
- Diseño responsive, menú móvil a pantalla completa y compatible con `prefers-reduced-motion`.
- Tipografías: Anton, Inter, Instrument Serif, JetBrains Mono y Mrs Saint Delafield (Google Fonts). Iconos de Devicon en un sprite SVG propio (`assets/icons.svg`) con solo los que usa el sitio.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- three.js (desde CDN, para la escena 3D)
- Git
- GitHub

## Secciones del portafolio

- Inicio
- Qué hago
- Mi proceso
- Proyectos: NOVA, Atlas, Fretlab y Chatbot RAG
- Sobre mí
- Formación en AWS
- Herramientas
- Contacto

## Ruta de aprendizaje

Actualmente estoy fortaleciendo conocimientos en:

- Desarrollo web con HTML, CSS y JavaScript
- Backend con Java y Spring Boot, y Node.js con Express
- Bases de datos relacionales y no relacionales
- Python para análisis de datos
- Git y GitHub
- Inteligencia artificial aplicada

## Objetivo del proyecto

Crear una página personal para presentar mi perfil profesional y tener una base donde pueda agregar futuros proyectos académicos, personales y de aprendizaje.

## Estructura del proyecto

```text
portafolio-web-samuel/
│
├── index.html
├── README.md
├── css/
│   ├── tokens.css        # colores, tipografías y medidas
│   ├── base.css          # reset, estilos globales y reveals
│   ├── components.css    # loader, cursor, navegación, botones y paneles
│   └── sections.css      # hero y secciones
├── js/
│   ├── i18n.js           # textos en inglés y español y botón EN/ES
│   ├── main.js           # arranque del sitio
│   ├── loader.js         # loader SL
│   ├── motion.js         # animaciones de scroll, navegación e interacción
│   ├── scene.js          # escena 3D del hero (three.js)
│   └── qr.js             # código QR hacia GitHub
└── assets/
    ├── favicon.svg
    ├── icons.svg         # iconos de las herramientas (Devicon, MIT)
    ├── img/
    │   ├── samuel-hero.webp
    │   ├── samuel-sobre-mi.webp
    │   └── og-image.jpg
    └── docs/
        ├── AWS_Cloud_Practitioner_Essentials_ESP_LATAM.pdf
        ├── AWS_Compute_Services_Overview.pdf
        ├── AWS_Fundamentals_of_Analytics_Parte_2.pdf
        ├── AWS_Glue_Getting_Started.pdf
        ├── Aspectos_basico_del_analisis_en_AWS_Parte_1.pdf
        └── Samuel_Rodolfo_Diaz_Licht_CV.pdf
```

## Cómo ejecutar el proyecto

1. Clonar el repositorio:

```bash
git clone https://github.com/samuelLicht/portafolio-web-samuel.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd portafolio-web-samuel
```

3. Servir la carpeta con un servidor local (el sitio usa módulos de JavaScript, que no funcionan al abrir `index.html` directamente con `file://`). Cualquiera de estas opciones sirve:

```bash
python -m http.server 8080
```

o abrir la carpeta en VS Code y usar la extensión Live Server.

4. Abrir `http://localhost:8080` en el navegador.

## Actualizaciones del proyecto

- Se creó la estructura inicial del portafolio.
- Se agregó una sección de ruta de aprendizaje.
- Se documentaron tecnologías, objetivos y estructura del proyecto.
- Se publicó el portafolio con GitHub Pages.
- Se desplegó el portafolio en Vercel.
- Se agregó botón de descarga de CV.
- Se rediseñó la interfaz completa con identidad negro y dorado.
- Se agregó intro animada con el monograma SL y frases en japonés.
- Se agregó sección de certificaciones.
- Se agregaron animaciones de scroll, menú móvil y botón para volver arriba.
- Se rediseñó todo el portafolio con estilo editorial oscuro en vino y crema, nueva foto, escena 3D, animaciones de scroll e interacción, y la sección de proyectos quedó como "próximamente".
- Se agregaron los proyectos Atlas, Fretlab y Chatbot RAG con enlace a sus repositorios.
- Se mejoró el rendimiento: los iconos pasaron de una fuente de 1,2 MB a un sprite SVG de 27 KB, la escena 3D usa la versión minificada de three.js y carga después de la página, el loader y las animaciones son más rápidos y el scroll hace menos trabajo por cuadro.
- Se cambió la sección de certificaciones por un bloque "Formación en AWS" con los cinco cursos completados y el enlace a cada constancia.
- Se agregó NOVA, mi asistente de escritorio con IA local, como proyecto destacado al inicio de la sección de proyectos.
- El portafolio quedó bilingüe: abre en inglés y un botón lo pasa a español. Se actualizó la presentación, el estado pasó a "disponible para trabajar", se agregó el área de apps de escritorio y la sección de herramientas pasó de 18 a 35 tecnologías usadas en mis proyectos.

## Autor

Samuel Licht
