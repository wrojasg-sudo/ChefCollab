# ChefCollab
Plataforma web colaborativa de recetas culinarias
# ChefCollab

## 1. Nombre del proyecto

**ChefCollab — Plataforma colaborativa de gestión y descubrimiento de recetas culinarias.**

## 2. Integrantes y roles

| Integrantes |

Wilberth Rojas Gutiérrez 

Maximiliano Badilla Cerdas

Charline Araya Fernández

Jean Franco González Alpízar

## 3. Descripción del proyecto

ChefCollab es una plataforma web orientada al descubrimiento, la organización y el intercambio de recetas culinarias. Su propósito es facilitar la búsqueda de recetas según los ingredientes disponibles, el presupuesto, las preferencias alimentarias y el nivel de dificultad.

La plataforma también busca fomentar la colaboración entre usuarios mediante la creación de recetas personalizadas, las valoraciones, los comentarios y el seguimiento de chefs y creadores de contenido culinario.

## 4. Alcance del proyecto

El proyecto contempla el diseño y desarrollo de una interfaz web utilizando HTML, CSS y JavaScript.

Entre las funcionalidades propuestas se encuentran:

- Búsqueda y filtrado de recetas.
- Visualización de ingredientes, costos y pasos de preparación.
- Guardado de recetas favoritas.
- Creación de versiones personalizadas de recetas.
- Planificación semanal de comidas y elaboración de listas de compras.
- Calificación y comentarios de recetas.
- Gestión de categorías y moderación de contenido.

Las funcionalidades se implementarán de acuerdo con los requerimientos y las prioridades definidas por el equipo.

## 5. Estrategia de ramas y commits

Se utilizará Git y GitHub para mantener el control de versiones y facilitar la colaboración.

- `main`: contiene la versión estable del proyecto.
- `develop`: integra los avances del equipo antes de incorporarlos a la versión estable.
- `feature/nombre-funcionalidad`: se utilizará para desarrollar funcionalidades específicas.

Los commits tendrán mensajes claros que describan los cambios realizados, por ejemplo:

- `docs: agregar README principal`
- `docs: incorporar wireframes en PDF`
- `feat: crear estructura inicial de la página`
- `style: ajustar estilos de navegación`

Los cambios se revisarán e integrarán en las ramas correspondientes antes de actualizar la versión estable.

## 6. Funcionalidades implementadas

Buscador de recetas: filtra recetas mientras el usuario escribe y muestra un mensaje cuando no encuentra resultados.

Creación de recetas: permite ingresar un título, seleccionar categorías y simular la publicación de una receta.

Validación de recetas: permite revisar las recetas creadas, aprobarlas, solicitar cambios y eliminarlas.

Planificador de menú semanal: permite editar el presupuesto, autocompletar el menú, marcar compras y exportar la lista de compras a un archivo de texto.

Retos y ranking: permite participar en retos, consultar el ranking y simular el progreso personal.

Detalle de receta: permite modificar las porciones, recalcular ingredientes y costos, valorar recetas y cambiar el estado de favoritos.

## 7.  Cómo ejecutar el proyecto

1 - Descargue o clone el repositorio de GitHub.

2 - Extraiga los archivos si descargó el proyecto en formato ZIP.

3 - Abra la carpeta del proyecto en Visual Studio Code o en otro editor de código.

4 - Abra directamente en el navegador el archivo HTML de la funcionalidad que desea probar. Por ejemplo, buscador.html o retos.html.

5 - También puede utilizar la extensión Live Server de Visual Studio Code para ejecutar las páginas en un servidor local.

No es necesario instalar dependencias de JavaScript para ejecutar las funcionalidades implementadas.



## 8. Estructura de archivos

Proyecto Diseño/

├── buscador.html

├── detalle-receta.html

├── Planificador.html

├── receta-nueva.html

├── retos.html

├── validacion-recetas.html

├── README.md

├── README_JS.md

├── src/

│   └── main.js

└── Style/

    ├── estilos.css
    
    └── detalle-receta.css

## 9.Organización de JavaScript

El archivo principal de JavaScript es src/main.js. Contiene las funciones que controlan las interacciones de las páginas.

El código utiliza el evento DOMContentLoaded para inicializar las funcionalidades correspondientes a cada página y emplea eventos como click e input, además de manipular el DOM para actualizar los elementos de la interfaz.

El archivo README_JS.md contiene documentación adicional sobre las funcionalidades implementadas.

## 10. Almacenamiento de datos

Se utiliza localStorage para simular la persistencia de las recetas creadas y compartir sus estados entre las páginas de creación y validación. Los datos se almacenan localmente en el navegador utilizado.
