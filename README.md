# CeCyTe Portal Estudiantil

Portal web para estudiantes del Colegio de Estudios Científicos y Tecnológicos del Estado de Baja California.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

El proyecto está en la carpeta **Escritorio → motta** (por ejemplo `C:\Users\<usuario>\Desktop\motta`).

```bash
cd C:\Users\marcu\Desktop\motta
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Credenciales de prueba

| Campo       | Valor        |
|------------|--------------|
| Matrícula  | `123456`     |
| Contraseña | `cecyte2024` |

## Stack

- Next.js 14 (App Router)
- React 18
- TypeScript (modo estricto)
- Tailwind CSS
- Zustand (persistencia de sesión en `localStorage`)
- React Hook Form
- Lucide React

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — compilación de producción
- `npm run start` — servidor de producción
- `npm run lint` — ESLint

## Notas

La sesión y los trámites modificados se guardan en el navegador (persistencia local). Para restablecer datos de demostración, borra el almacenamiento local del sitio o usa una ventana de incógnito.
