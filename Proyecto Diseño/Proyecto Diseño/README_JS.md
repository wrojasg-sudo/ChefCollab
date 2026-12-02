# Documentación de Funcionalidades JavaScript - ChefCollab

Este documento detalla las funcionalidades interactivas añadidas al frontend del proyecto utilizando JavaScript puro (Vanilla JS), cumpliendo con los requerimientos de manejo de eventos, manipulación del DOM y validación de formularios.

## Estructura Técnica
- **Archivo Central:** `src/main.js`
- **Implementación:** Se utiliza el evento `DOMContentLoaded` para inicializar la lógica específica de cada página según la URL actual.
- **Persistencia:** Se utiliza `localStorage` para simular una base de datos y mantener los cambios entre sesiones (ej. recetas nuevas).

## 1. Buscador Inteligente (`buscador.html`)
- **Funcionamiento:** Filtra las tarjetas de recetas en tiempo real mientras el usuario escribe.
- **Técnica:** Utiliza el evento `input`. Si no hay coincidencias, el DOM se modifica dinámicamente para mostrar un mensaje de "No se encontraron resultados".

## 2. Creación de Recetas (`receta-nueva.html`)
- **Interactividad en Tags:** Las etiquetas de categoría son clicables; cambian de color al seleccionarse/deseleccionarse.
- **Validación de Formulario:** Verifica que el título tenga al menos 5 caracteres y no esté vacío antes de permitir la publicación.
- **Simulación CRUD (Create):** Al "Publicar", la receta se guarda en `localStorage` con un ID único y estado "Pending".

## 3. Validación de Recetas (`validacion-recetas.html`)
- **Sincronización:** Carga automáticamente las recetas creadas por los usuarios desde el `localStorage`.
- **Manejo de Estados:** 
    - **Aprobar:** Cambia el estado a "Approved" (verde).
    - **Solicitar Cambios:** Valida que el revisor haya escrito una nota y cambia el estado a "Needs Changes" (rojo).
- **Eliminación (Delete):** Botón dinámico que borra recetas permanentemente de la lista y del almacenamiento.

## 4. Planificador y Menú Semanal (`planificador.html`)
- **Edición en Caliente:** Al hacer clic en cualquier comida del calendario (ej. Almuerzo del Lunes), se abre un `prompt` que permite cambiar el nombre del plato inmediatamente.
- **Presupuesto Dinámico:** Marcar checkboxes en la lista de compras actualiza el monto de "Gastado" y la barra de progreso general.
- **Automatización:**
    - **Autocompletar:** Llena el menú con platos aleatorios usando un array de datos.
    - **Exportar:** Genera y descarga un archivo `.txt` con los ingredientes de la lista de compras.

## 5. Retos y Ranking (`retos.html`)
- **Participación Dual:** Permite unirse y salirse de los retos, cambiando el estilo de los botones y los textos informativos.
- **Ranking Expandible:** Al hacer clic en "Ver ranking completo", se crean nuevos elementos `<li>` en el DOM con usuarios adicionales.
- **Simulador de Progreso:** Botón interactivo que aumenta la barra de progreso personal en un 33% por clic hasta completar el reto.

## 6. Detalle de Receta (`detalle-receta.html`)
- **Cálculo de Porciones:** Al cambiar el número de porciones (2, 4, 6, 8), JavaScript recalcula automáticamente la cantidad de cada ingrediente y el costo total/por porción.
- **Sistema de Valoración:** Sistema de 5 estrellas interactivo que responde al clic del usuario y muestra un mensaje de agradecimiento.
- **Favoritos:** Botón de "toggle" que cambia de estado visual y texto al guardar la receta.

---

1. **"Todo es dinámico":** No se recarga la página para mostrar cambios (Buscador, Porciones, Progreso).
2. **"Persistencia de datos":** Si creas una receta en una página, aparecerá en la otra (Validación) gracias al uso de `localStorage`.
3. **"Manipulación del DOM":** Creamos botones, mensajes y elementos de lista desde cero usando código cuando el usuario realiza una acción.