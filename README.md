# KH Peluquería Canina · Web

Web de reservas para KH Peluquería Canina (Madrid).
Stack: **Next.js 14 (App Router) + TypeScript + Tailwind + Supabase + Resend**.

---

## Estructura del proyecto

```
.
├─ supabase/
│  └─ schema.sql                    # Esquema de base de datos
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx                   # Landing
│  │  ├─ globals.css
│  │  ├─ not-found.tsx
│  │  ├─ reservar/page.tsx          # Wizard 4 pasos
│  │  ├─ admin/
│  │  │  ├─ login/page.tsx          # Login Supabase Auth
│  │  │  ├─ page.tsx                # Dashboard (server)
│  │  │  └─ AdminDashboard.tsx      # Dashboard cliente
│  │  └─ api/
│  │     ├─ availability/route.ts   # GET huecos disponibles
│  │     └─ bookings/
│  │        ├─ route.ts             # POST crear reserva
│  │        └─ [id]/route.ts        # PATCH/DELETE (admin)
│  ├─ components/
│  │  ├─ Nav.tsx
│  │  ├─ WhatsAppFab.tsx
│  │  ├─ Reveal.tsx
│  │  ├─ Placeholder.tsx            # Imagen placeholder (sustituible)
│  │  ├─ landing/                   # Secciones de la home
│  │  │  ├─ Hero.tsx
│  │  │  ├─ SocialProof.tsx
│  │  │  ├─ Benefits.tsx
│  │  │  ├─ Services.tsx
│  │  │  ├─ CtaBand.tsx
│  │  │  ├─ Process.tsx
│  │  │  ├─ Gallery.tsx
│  │  │  ├─ Testimonials.tsx
│  │  │  ├─ FinalCta.tsx
│  │  │  └─ Footer.tsx
│  │  └─ booking/Wizard.tsx         # Wizard de 4 pasos
│  ├─ lib/
│  │  ├─ services.ts                # Catálogo de servicios
│  │  ├─ schemas.ts                 # Zod
│  │  ├─ slots.ts                   # Lógica disponibilidad
│  │  ├─ utils.ts
│  │  ├─ email.ts                   # Resend
│  │  └─ supabase/
│  │     ├─ client.ts               # browser
│  │     ├─ server.ts               # server (cookies)
│  │     └─ admin.ts                # service_role
│  └─ middleware.ts                 # Protege /admin
├─ tailwind.config.ts
├─ next.config.mjs
├─ tsconfig.json
├─ package.json
└─ .env.example
```

---

## 1) Setup local

```bash
npm install
cp .env.example .env.local   # rellena las variables
npm run dev                  # http://localhost:3000
```

### Variables de entorno

```
NEXT_PUBLIC_SUPABASE_URL        # URL de tu proyecto Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY   # anon key (cliente)
SUPABASE_SERVICE_ROLE_KEY       # service_role (servidor, secreta)
RESEND_API_KEY                  # API key de Resend
RESEND_FROM                     # "KH <reservas@tudominio.com>"
BUSINESS_EMAIL                  # Email donde recibir las reservas (opcional)
NEXT_PUBLIC_SITE_URL            # https://tu-dominio.com
```

---

## 2) Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. SQL Editor → pega el contenido de `supabase/schema.sql` y ejecuta.
3. **Authentication → Users → Add user** → crea el usuario admin (email + password).
   Ese usuario será quien acceda a `/admin/login`.
4. Copia las claves a `.env.local`:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (¡secreta!)

> RLS está activo en `bookings` sin policies → solo la API (service_role) puede leer/escribir. Reservar es público porque pasa por la API; el panel admin requiere login.

---

## 3) Configurar Resend

1. Crea cuenta en [resend.com](https://resend.com).
2. Para pruebas: usa `onboarding@resend.dev` como `RESEND_FROM` (solo envía a tu propio email).
3. Para producción: verifica tu dominio y usa `reservas@tudominio.com`.
4. Copia la API key a `RESEND_API_KEY`.

---

## 4) Reemplazar imágenes placeholder

Las imágenes son placeholders gradientes (`<Placeholder />`). Para sustituirlas:

1. Coloca tus fotos en `public/img/`.
2. Reemplaza `<Placeholder ... />` por `<Image src="/img/foo.jpg" ... />` (importa `next/image`).
3. Sitios donde sustituir: `Hero.tsx`, `Gallery.tsx`.

---

## 5) Deploy en Vercel

1. Sube el repo a GitHub.
2. En [vercel.com](https://vercel.com) → **Add New Project** → importa el repo.
3. Framework: **Next.js** (auto-detectado).
4. **Environment Variables**: añade las mismas variables del `.env.local`.
5. Deploy.
6. Conecta tu dominio en *Project → Settings → Domains*.

> Antes del primer deploy, asegúrate de haber ejecutado el SQL en Supabase y creado el usuario admin.

---

## URLs

- `/` — Landing
- `/reservar` — Wizard de reserva (4 pasos)
- `/reservar?service=completa` — Wizard con servicio preseleccionado
- `/admin/login` — Login admin
- `/admin` — Dashboard (citas, estados, eliminar)

## Lógica clave

- **Horario**: L–V 10:00–19:00 (configurable en `src/lib/slots.ts`).
- **Slots**: granularidad 30 min, generados según duración del servicio.
- **Anti-solapamiento**: validado en cliente (huecos ya filtrados) **y** en servidor (check transaccional al insertar).
- **Estados**: `pending` (default) → `confirmed` / `completed` / `cancelled`.
- **Email**: confirmación al cliente + aviso al `BUSINESS_EMAIL` (si está definido).

## Cómo añadir/modificar servicios

Edita `src/lib/services.ts`. El catálogo es declarativo: cambia precio, duración, descripción, etc.

---

## Scripts

```bash
npm run dev         # desarrollo
npm run build       # build producción
npm run start       # servidor producción
npm run typecheck   # tsc
```
