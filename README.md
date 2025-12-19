# News App Challenge

React Native app built with **Expo** and **TypeScript**.

It includes a small but realistic feature set (news, users, favorites) plus a **demo login** (fake auth) to showcase state, persistence, routing, and i18n.

## Features

- **Login (demo)**
  - Fake authentication via an in-memory repository (no backend).
  - Session persisted locally and auto-hydrated.
- **News**
  - Categories + search.
  - Infinite pagination (load more) and pull-to-refresh.
  - Detail screen with external link.
- **Favorites**
  - Favorited news persisted locally.
- **Users**
  - List + search.
- **Internationalization (i18n)**
  - English/Spanish.
  - Language toggle in UI.
- **Testing**
  - Unit/component tests with Jest.

## Extra points

- **Demo login for this challenge**
  - The login flow is intentionally fake (no backend) and exists only to showcase routing, persistence, and state management.
- **Infinite scroll / pagination**
  - News list supports incremental loading (load more) to demonstrate pagination handling.
- **Internationalization (multi-language)**
  - App supports English/Spanish and persists the chosen language.
- **Clean-ish architecture**
  - Feature-first layering (`domain` / `data` / `presentation`) with repositories and mappers.
- **Automated tests**
  - Component/unit tests to validate shared UI and core feature behavior.

## Tech stack

- **Expo** (SDK 54)
- **React Native**
- **TypeScript**
- **expo-router** for file-based navigation
- **Zustand** for state management
- **AsyncStorage** for persistence
- **i18next + react-i18next** for translations
- **expo-localization** for device language detection
- **jest-expo + @testing-library/react-native** for testing

## Architecture

This project follows a **feature-first** structure inspired by **Clean Architecture**.

### Layering per feature

Each feature is organized as:

- **`domain/`**
  - Business types + contracts (interfaces)
  - Pure logic (no UI, no networking)
- **`data/`**
  - Adapters to external systems (HTTP clients, DTOs)
  - Mappers from API/DTO to domain models
  - Repository implementations
- **`presentation/`**
  - UI hooks/view-models + Zustand stores
  - Components/screens that consume the view-model

### Why this approach

- **Testability**: domain logic can be tested without UI/network.
- **Replaceability**: swapping APIs or changing response formats is contained in `data/`.
- **Scalability**: features remain isolated; shared code stays minimal and intentional.

## Design patterns used

- **Repository pattern**
  - `domain` defines the contract, `data` provides implementations.
- **Mapper pattern**
  - Isolates DTO changes from the domain/UI.
- **ViewModel (hook) + Store**
  - Feature view-model hooks orchestrate loading/pagination/errors and expose a UI-friendly API.
  - Zustand store persists and shares state.

## Design decisions

- **Demo login (fake auth)**
  - The login exists only for this challenge to demonstrate session lifecycle (sign-in/sign-out), persistence/hydration, and navigation guarding.
  - It uses an in-memory repository by design (no backend dependency).
- **State management: Zustand + AsyncStorage**
  - Chosen for a small API surface, minimal boilerplate, and good fit for persisted client state (session + favorites).
- **Navigation: expo-router**
  - File-based routing keeps navigation structure close to screens and reduces manual navigation configuration.
- **Internationalization: i18next + react-i18next + expo-localization**
  - Provides scalable translation structure and a deterministic language toggle, while also supporting device language detection.
- **Infinite scroll / pagination (News)**
  - Implemented to handle large lists efficiently and to demonstrate pagination, caching, and loading states.

Trade-offs:

- This is a “clean-ish” architecture aimed at clarity and testability; some abstractions may be more than what a tiny app strictly needs.
- A fake auth repository is not production-ready by definition, but keeps the demo fully runnable without external services.

## APIs used

- **NewsData API** (news)
  - Used by `features/news`.
  - Requires an API key.
- **JSONPlaceholder** (users)
  - Used by `features/users`.

## Routing / Navigation

This project uses **`expo-router`**, so routes live under the `app/` folder.

- Tabs: `app/(tabs)`
  - `app/(tabs)/index.tsx` (News)
  - `app/(tabs)/favorites.tsx` (Favorites)
  - `app/(tabs)/users.tsx` (Users)
- Auth group: `app/(auth)`
  - `app/(auth)/login.tsx`
- Stack: `app/news/[id].tsx` (News detail)

## Folder structure

High-level:

```text
app/                # expo-router routes (screens)
features/           # feature modules (clean-ish layers)
  auth/
  news/
  users/
shared/             # shared UI/hooks/theme/i18n
__tests__/          # jest tests
assets/             # expo app assets (icon/splash/etc)
```

## Environment variables

This app expects an Expo public env var for the News API:

- `EXPO_PUBLIC_NEWSDATA_API_KEY`

Create a `.env` file at the project root:

```bash
EXPO_PUBLIC_NEWSDATA_API_KEY=your_key_here
```

## Credentials

You can use any email and password for the demo login; the response will always be successful.

## Setup / Installation

Requirements:

- Node.js (recommended: Node 20+)
- npm
- Xcode (iOS) and/or Android Studio (Android) if running on simulators/emulators

Install:

```bash
npm install
```

Run (dev):

```bash
npm start
```

Or:

```bash
npm run ios
npm run android
npm run web
```

## Scripts

- `npm start`: start Expo
- `npm run ios`: start on iOS simulator
- `npm run android`: start on Android emulator/device
- `npm run web`: start web build
- `npm test`: run Jest tests
- `npm run lint`: run lint checks

## Testing

- Jest is configured to run tests from `__tests__/`.
- Test stack: `jest-expo` + `@testing-library/react-native`.


# News App Challenge (Español)

App de React Native construida con **Expo** y **TypeScript**.

Incluye un set pequeño pero realista de features (noticias, usuarios, favoritos) + un **login demo** (auth falsa) para demostrar manejo de estado, persistencia, routing e i18n.

## Características

- **Login (demo)**
  - Autenticación falsa mediante un repositorio en memoria (sin backend).
  - Sesión persistida localmente y auto-hidratada.
- **Noticias**
  - Categorías + búsqueda.
  - Paginación infinita (load more) y pull-to-refresh.
  - Pantalla de detalle con link externo.
- **Favoritos**
  - Noticias favoritas persistidas localmente.
- **Usuarios**
  - Lista + búsqueda.
- **Internacionalización (i18n)**
  - Inglés/Español.
  - Toggle de idioma en la UI.
- **Testing**
  - Tests unitarios/de componentes con Jest.

## Puntos extra

- **Login demo para este challenge**
  - El flujo de login es intencionalmente falso (sin backend) y existe solo para demostrar routing, persistencia y manejo de estado.
- **Scroll infinito / paginación**
  - La lista de noticias soporta carga incremental (load more) para demostrar manejo de paginación.
- **Multiidioma (i18n)**
  - La app soporta Inglés/Español y persiste el idioma seleccionado.
- **Arquitectura “clean-ish”**
  - Capas por feature (`domain` / `data` / `presentation`) con repositorios y mappers.
- **Tests automatizados**
  - Tests de componentes/unitarios para validar UI compartida y comportamiento core.

## Stack tecnológico

- **Expo** (SDK 54)
- **React Native**
- **TypeScript**
- **expo-router** para navegación file-based
- **Zustand** para manejo de estado
- **AsyncStorage** para persistencia
- **i18next + react-i18next** para traducciones
- **expo-localization** para detección de idioma del dispositivo
- **jest-expo + @testing-library/react-native** para testing

## Arquitectura

Este proyecto sigue una estructura **feature-first** inspirada en **Clean Architecture**.

### Capas por feature

Cada feature está organizado como:

- **`domain/`**
  - Tipos de negocio + contratos (interfaces)
  - Lógica pura (sin UI, sin networking)
- **`data/`**
  - Adaptadores a sistemas externos (clientes HTTP, DTOs)
  - Mappers desde API/DTO a modelos de dominio
  - Implementaciones de repositorios
- **`presentation/`**
  - Hooks/view-models + stores de Zustand
  - Componentes/pantallas que consumen el view-model

### Por qué este enfoque

- **Testeabilidad**: la lógica de dominio se puede testear sin UI/network.
- **Reemplazabilidad**: cambios de API/formato se encapsulan en `data/`.
- **Escalabilidad**: los features quedan aislados; lo compartido se mantiene mínimo e intencional.

## Patrones de diseño usados

- **Repository pattern**
  - `domain` define el contrato, `data` provee las implementaciones.
- **Mapper pattern**
  - Aísla cambios de DTO/API del dominio/UI.
- **ViewModel (hook) + Store**
  - Los hooks view-model orquestan loading/paginación/errores y exponen una API amigable para la UI.
  - El store de Zustand persiste y comparte estado.

## Decisiones de diseño

- **Login demo (auth falsa)**
  - El login existe solo para este challenge y busca demostrar el ciclo de vida de sesión (sign-in/sign-out), persistencia/hidratación y un guard de navegación.
  - Se usa un repositorio en memoria a propósito (sin depender de un backend).
- **Manejo de estado: Zustand + AsyncStorage**
  - Elegido por ser liviano, con poco boilerplate y muy útil para estado persistente en el cliente (sesión + favoritos).
- **Navegación: expo-router**
  - El routing basado en archivos mantiene la estructura de navegación cerca de las pantallas y reduce configuración manual.
- **Internacionalización: i18next + react-i18next + expo-localization**
  - Permite escalar traducciones, persistir un toggle de idioma y soportar detección de idioma del dispositivo.
- **Scroll infinito / paginación (Noticias)**
  - Implementado para manejar listas grandes eficientemente y demostrar paginación, caching y estados de carga.

Trade-offs:

- La arquitectura “clean-ish” prioriza claridad y testeabilidad; algunas abstracciones pueden ser más de lo estrictamente necesario para una app pequeña.
- El repositorio de auth fake no es apto para producción por definición, pero permite correr el demo sin servicios externos.

## APIs utilizadas

- **NewsData API** (noticias)
  - Usada por `features/news`.
  - Requiere API key.
- **JSONPlaceholder** (usuarios)
  - Usada por `features/users`.

## Routing / Navegación

Este proyecto usa **`expo-router`**, así que las rutas viven bajo la carpeta `app/`.

- Tabs: `app/(tabs)`
  - `app/(tabs)/index.tsx` (Noticias)
  - `app/(tabs)/favorites.tsx` (Favoritos)
  - `app/(tabs)/users.tsx` (Usuarios)
- Grupo Auth: `app/(auth)`
  - `app/(auth)/login.tsx`
- Stack: `app/news/[id].tsx` (Detalle de noticia)

## Estructura de carpetas

Vista general:

```text
app/                # rutas (pantallas) expo-router
features/           # módulos por feature (capas clean-ish)
  auth/
  news/
  users/
shared/             # UI/hooks/theme/i18n compartido
__tests__/          # tests jest
assets/             # assets de expo (icon/splash/etc)
```

## Variables de entorno

Esta app espera una variable pública de Expo para la API de noticias:

- `EXPO_PUBLIC_NEWSDATA_API_KEY`

Crea un archivo `.env` en la raíz del proyecto:

```bash
EXPO_PUBLIC_NEWSDATA_API_KEY=tu_key_aqui
```

## Credenciales

Puedes utilizar cualquier email y password para el login demo, el flujo siempre es exitoso.

## Setup / Instalación

Requisitos:

- Node.js (recomendado: Node 20+)
- npm
- Xcode (iOS) y/o Android Studio (Android) si vas a correr en simuladores/emuladores

Instalar:

```bash
npm install
```

Correr (dev):

```bash
npm start
```

O:

```bash
npm run ios
npm run android
npm run web
```

## Scripts

- `npm start`: inicia Expo
- `npm run ios`: inicia en iOS simulator
- `npm run android`: inicia en Android emulator/device
- `npm run web`: inicia web build
- `npm test`: corre tests Jest
- `npm run lint`: corre lint checks

## Testing

- Jest está configurado para correr los tests desde `__tests__/`.
- Stack de test: `jest-expo` + `@testing-library/react-native`.

## Video demo


