# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Ejemplo: paginado con tarjetas y rutas dinámicas ✅

A continuación encontrarás una explicación más detallada de este ejemplo: objetivo, estructura de archivos, cómo funciona la paginación y cómo extenderlo.

---

## ✨ Objetivo
Crear una interfaz simple en React que muestre una lista paginada de tarjetas (cards) basadas en datos locales (`JSON`) y permita abrir una ruta dinámica para ver el **detalle completo** de cada elemento.

---

## 🗂 Estructura de archivos (resumen)

- `src/data/items.json` — Datos de ejemplo (array de objetos con `id`, `title`, `image`, `summary`, `content`, `tags`, `date`).
- `src/components/CardItem.jsx` — Tarjeta individual con imagen, título, resumen y enlace a la página de detalle.
- `src/components/CardList.jsx` — Listado que calcula el fragmento de datos para la página actual y renderiza las tarjetas.
- `src/components/Pagination.jsx` — Controles de paginación (Prev / Next / páginas).
- `src/pages/ItemDetail.jsx` — Página de detalle dinámica accesible en `/items/:id`.
- `src/styles/*` — Todos los CSS del proyecto se encuentran en esta carpeta.
- `src/App.jsx` — Rutas principales del proyecto (`/` y `/items/:id`).
- `src/main.jsx` — Envoltura con `BrowserRouter`.

---

## 🧠 Cómo funciona la paginación (cliente)

1. `CardList` importa `items.json` y define `perPage` (actualmente 6).
2. Calcula `totalPages = Math.ceil(items.length / perPage)`.
3. Usa `page` (estado) y hace `slice` del array para obtener los elementos de la página actual.
4. Renderiza los `CardItem` para esos elementos y muestra `Pagination` para cambiar de página.

Nota: esta implementación es **cliente-side** (todo el dataset está en memoria). Para datasets grandes se recomienda paginado por servidor (fetch con page/limit).

---

## 🔁 Rutas dinámicas

- Al hacer click en la tarjeta, el enlace navega a `/items/:id`.
- `ItemDetail` usa `useParams()` para leer `id` y buscar el objeto en `items.json`.
- Si no existe el `id`, se muestra un mensaje de "No encontrado".

---

## ▶️ Cómo ejecutar (local)

1. Instala dependencias:

   ```bash
   pnpm install
   ```

2. Ejecuta el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

3. Abre `http://localhost:5173/` en tu navegador y prueba la paginación y la navegación a detalle.

---

## ✅ Buenas prácticas y mejoras sugeridas

- Paginación con query params: usar `?page=2` para que las páginas sean enlazables y el estado persista al recargar.
- Búsqueda / Filtros: añadir un input que filtre `items.json` por `title` o `tags` y resetear la paginación al filtrar.
- Paginación por servidor: si los datos son grandes, exponer un endpoint `/api/items?page=...&limit=...`.
- Convertir CSS a módulos (`*.module.css`) o usar CSS-in-JS para evitar colisiones y facilitar el mantenimiento.
- Añadir pruebas unitarias e2e para navegación y paginación.

---

## 🛠 Notas de desarrollo

- Proyecto usa **React 19**, **Vite** y **react-router-dom v6**.
- Prefiero `pnpm` pero el proyecto funciona con `npm` o `yarn` si lo prefieres.
- Para cambiar el número de elementos por página, edita `perPage` en `src/components/CardList.jsx`.

---



