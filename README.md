# cats-frontend

> **Autor:** [Andrew Ariza](https://github.com/AndrewAriza) — andrewariza.dev@gmail.com
> **Repositorio:** https://github.com/AndrewAriza/cats-frontend
> **Backend relacionado:** [cats-backend](https://github.com/AndrewAriza/cats-backend)

SPA Angular 21 para explorar razas de gatos. Consume la API provista por [cats-backend](https://github.com/AndrewAriza/cats-backend).

## Stack

| Tecnología              | Versión              | Notas                                                |
| ----------------------- | -------------------- | ---------------------------------------------------- |
| **Angular**             | **21.2.x**           | Signals, Zoneless, control flow `@if`/`@for`         |
| **TypeScript**          | **5.9.x**            | `module: preserve`, `strict: true`                   |
| **spartan/ui (Helm)**   | local                | Directives: `hlmBtn`, `hlmInput`, `hlmCard`, `hlmAlert`, `hlmBadge`, `hlmSelect`, `hlmToaster` |
| **@spartan-ng/brain**   | **0.0.1-alpha.650**  | Primitivas headless: `BrnSelectImports`              |
| **Tailwind CSS**        | **4.x**              | CSS variables + `@theme inline`, sin `tailwind.config.js` |
| **class-variance-authority** | 0.7.x         | Variantes tipadas para componentes Helm             |
| **lucide-angular**      | **0.577.x**          | Iconos SVG — usado en breeds (cat icon)              |
| **ngx-sonner**          | **3.1.x**            | Toast notifications — expuesto vía `hlm-toaster`     |
| RxJS                    | 7.8.x                | Peer dep de Angular — HttpClient + debounce búsqueda |
| **Vitest**              | **4.x**              | Unit tests (16 tests)                                |
| ESLint                  | 10.x                 | `typescript-eslint` 8.x + `angular-eslint` 21.x      |
| Prettier                | 3.x                  |                                                      |

## Estructura

```
src/
├── libs/ui/                    # Helm directives (estilo spartan/ui, generados localmente)
│   ├── shared/hlm.ts           # Utilidad clsx + tailwind-merge
│   ├── ui-button-helm/         # HlmButtonDirective  → [hlmBtn]
│   ├── ui-input-helm/          # HlmInputDirective   → [hlmInput]
│   ├── ui-card-helm/           # HlmCard* directives → [hlmCard], [hlmCardHeader], etc.
│   ├── ui-alert-helm/          # HlmAlert* directives → [hlmAlert], [hlmAlertTitle], etc.
│   ├── ui-badge-helm/          # HlmBadgeDirective   → [hlmBadge]
│   ├── ui-label-helm/          # HlmLabelDirective   → [hlmLabel]
│   ├── ui-select-helm/         # HlmSelectComponent  → <hlm-select> (wrapper de BrnSelectImports)
│   └── ui-sonner-helm/         # HlmToasterComponent → <hlm-toaster> (wrapper de ngx-sonner)
└── app/
    ├── core/
    │   ├── models/             # interfaces TypeScript
    │   ├── services/           # BreedService, AuthService (Signals)
    │   ├── guards/             # authGuard funcional
    │   └── interceptors/       # JWT interceptor funcional
    └── features/
        ├── breeds/             # Vista 1 + 2
        ├── auth/               # Vista 3 (login) + 4 (register)
        └── profile/            # Vista 5 (protegida)
```

## Requisitos

- Node.js ≥ 24.0.0
- [cats-backend](https://github.com/AndrewAriza/cats-backend) corriendo en `http://localhost:3000`

## Ejecución local

```bash
npm install
npm start         # ng serve → http://localhost:4200
```

> Asegúrate de tener [cats-backend](https://github.com/AndrewAriza/cats-backend) levantado antes de iniciar.

## Scripts

```bash
npm start             # ng serve — http://localhost:4200
npm run build         # ng build — producción → dist/
npm test              # Vitest — 16 tests
npm run lint          # ESLint
npm run lint:fix      # ESLint con auto-fix
npm run format        # Prettier
npm run format:check  # Prettier check
```

## Docker

```bash
# Requiere cats-backend corriendo en http://localhost:3000
docker-compose up --build

# Frontend → http://localhost:4200
```

## Vistas

| Vista | Ruta             | Descripción                                    | Auth |
| ----- | ---------------- | ---------------------------------------------- | ---- |
| 1     | `/breeds`        | Dropdown + carrusel de imágenes + info de raza | —    |
| 2     | `/breeds`        | Tabla con filtro de búsqueda (debounce 300ms)  | —    |
| 3     | `/auth/login`    | Login con reactive forms + spartan/ui cards    | —    |
| 4     | `/auth/register` | Registro con reactive forms + spartan/ui cards | —    |
| 5     | `/profile`       | Perfil del usuario + badge autenticado         | JWT  |

## UI: spartan/ui Helm (standalone)

Los componentes de UI se generan localmente en `src/libs/ui/` siguiendo el patrón de [spartan/ui](https://www.spartan.ng/). Son **directivas standalone** que aplican clases Tailwind via host binding:

```typescript
// Uso en cualquier componente standalone
import { HlmButtonDirective }  from '@ui/ui-button-helm';
import { HlmInputDirective }   from '@ui/ui-input-helm';
import { HlmCardImports }      from '@ui/ui-card-helm';
import { HlmAlertImports }     from '@ui/ui-alert-helm';
import { HlmBadgeDirective }   from '@ui/ui-badge-helm';
import { HlmLabelDirective }   from '@ui/ui-label-helm';
```

```html
<!-- Botón con variantes -->
<button hlmBtn>Default</button>
<button hlmBtn variant="outline">Outline</button>
<button hlmBtn variant="destructive" size="sm">Delete</button>

<!-- Input -->
<input hlmInput type="email" placeholder="you@example.com" />

<!-- Card -->
<div hlmCard>
  <div hlmCardHeader>
    <h2 hlmCardTitle>Title</h2>
    <p hlmCardDescription>Description</p>
  </div>
  <div hlmCardContent>…</div>
  <div hlmCardFooter>…</div>
</div>

<!-- Alert -->
<div hlmAlert variant="destructive">
  <p hlmAlertTitle>Error</p>
  <p hlmAlertDescription>Something went wrong.</p>
</div>
```

El path alias `@ui/*` → `src/libs/ui/*` está configurado en `tsconfig.json`.

## Highlights técnicos

- **spartan/ui Helm**: directivas standalone con `cva` + `tailwind-merge` — misma API que spartan/ui oficial
- **Tailwind CSS v4**: configuración via `@theme inline` con CSS variables; sin `tailwind.config.js`
- **Signals**: `signal()`, `computed()`, `.asReadonly()` — estado reactivo sin Zone.js
- **Zoneless**: `provideBrowserGlobalErrorListeners()` — sin `zone.js`
- **Control flow**: `@if`, `@for`, `@empty`, `@else` — sin `*ngIf`/`*ngFor`
- **`inject()`** en lugar de constructor injection; campos privados con `#`
- **Standalone components** + lazy loading por ruta (`loadComponent`)
- **Guards y interceptors funcionales** — `CanActivateFn`, `HttpInterceptorFn`
- **`provideHttpClient()`** + `withInterceptors()` — sin NgModules
- JWT obtenido de [cats-backend](https://github.com/AndrewAriza/cats-backend) inyectado automáticamente en cada request mediante `authInterceptor`

## Licencia

MIT © [Andrew Ariza](https://github.com/AndrewAriza)
