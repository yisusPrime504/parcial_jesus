# Parcial Programación Web - Reporte de fallas en salas de cómputo

Aplicación hecha con **React + Vite** y **Firebase Firestore**. El usuario elige la sala donde ocurrió un incidente y guarda un ticket con la falla del equipo.

## Instalación y ejecución

```bash
npm install
npm run dev
```

## Componentes

- `SelectorSala`: lee los documentos de `salas_computo` y muestra las salas para elegir una.
- `FormularioIncidencia`: recibe la sala elegida, pide número de equipo, prioridad y descripción, y guarda el ticket en `reportes_fallas`.

## Firestore

- **`salas_computo`** (lectura): se llena a mano desde la consola de Firebase.
- **`reportes_fallas`** (escritura, se llena desde React):
  - `sala` (string)
  - `numeroEquipo` (string, ej. `"pc-12"`)
  - `descripcionfalla` (string)
  - `reportadopor` (string)
  - `prioridad` (string: `baja`, `media` o `alta`)

Las credenciales están en `src/Firebase/config.js`. Firestore debe estar creado en la consola y con reglas que permitan leer y escribir (modo de prueba).
