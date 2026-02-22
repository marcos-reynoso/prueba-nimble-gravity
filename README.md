# Nimble Gravity — Job Apply

Challenge técnico para Nimble Gravity. App en React + TypeScript + Vite que consume la API de Nimble Gravity para listar posiciones abiertas y enviar una postulación.

## Stack

- React 18
- TypeScript
- Vite
- pnpm

## Requisitos

- Node.js >= 18
- pnpm >= 9

```bash
npm install -g pnpm
```

---

## 1. Clonar el repositorio

```bash
git clone https://github.com/marcos-reynoso/prueba-nimble-gravity.git
cd prueba-nimble-gravity
```

## 2. Instalar dependencias

```bash
pnpm install
```

## 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Editá el `.env`:

```env
VITE_API_BASE_URL=https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net
VITE_CANDIDATE_EMAIL=tu-email@ejemplo.com  # reemplazar con tu email
```

| Variable               | Descripción                                    |
|------------------------|------------------------------------------------|
| `VITE_API_BASE_URL`    | URL base de la API — no modificar              |
| `VITE_CANDIDATE_EMAIL` | Tu email registrado en el proceso de selección |

## 4. Levantar el proyecto

```bash
pnpm dev
```

## 5. Abrir en el navegador

```
http://localhost:5173
```

---

## Estructura

```
src/
├── api/
│   ├── candidate.ts      # getCandidateByEmail, applyToJob
│   ├── jobs.ts           # getJobList
│   └── http.ts           # helper HTTP con manejo de errores
├── components/
│   ├── JobList.tsx
│   ├── JobItem.tsx
│   └── StatusMessage.tsx
├── hooks/
│   ├── useCandidate.ts
│   └── useJobs.ts
├── types/
│   └── index.ts          # Candidate, Job, ApplyToJobBody, ApplyToJobResponse
├── App.tsx
├── App.css
├── main.tsx
└── index.css
``