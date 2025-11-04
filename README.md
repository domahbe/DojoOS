# DojoOS

Komplettverwaltung für Kampfsportschulen - Monorepo Setup

## 📋 Voraussetzungen

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL >= 14.0

## 🚀 Setup

### 1. Dependencies installieren

```bash
pnpm install
```

### 2. Datenbank einrichten

Erstelle eine PostgreSQL-Datenbank und kopiere `.env.example` zu `.env`:

```bash
cp .env.example .env
```

Bearbeite `.env` und setze deine `DATABASE_URL`:

```
DATABASE_URL="postgresql://user:password@localhost:5432/dojoos?schema=public"
```

### 3. Datenbank-Migrationen ausführen

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

### 4. Entwicklung starten

In separaten Terminals:

```bash
# Terminal 1: Web App (Next.js)
pnpm dev --filter=web

# Terminal 2: API (NestJS)
pnpm dev --filter=api
```

Oder alles zusammen:

```bash
pnpm dev
```

## 📁 Projektstruktur

```
DojoOS/
├── apps/
│   ├── web/          # Next.js 14 App (Frontend)
│   └── api/          # NestJS API (Backend)
├── packages/
│   ├── ui/           # Shared UI Components
│   └── config/       # Shared Zod Schemas & Types
├── prisma/           # Prisma Schema & Migrations
└── .github/          # CI/CD Workflows
```

## 🔐 Authentication

Die Anwendung nutzt NextAuth.js mit:
- Email/Password Login
- Magic Link Login
- Session-basierte Authentifizierung

Standard-Admin-Account nach Seed:
- Email: `admin@demo.dojoos.local`
- Password: `demo123` (in Production ändern!)

## 🗄️ Datenbank

Prisma wird für das Datenbank-Management verwendet:

```bash
# Migration erstellen
pnpm db:migrate

# Studio öffnen
pnpm db:studio

# Datenbank zurücksetzen
pnpm db:reset
```

## 🧪 Testing

```bash
# TypeScript typecheck
pnpm typecheck

# Linting
pnpm lint

# Build test
pnpm build
```

## 📝 API Endpunkte

- `POST /orgs` - Organisation erstellen
- `GET /orgs/:id` - Organisation abrufen
- `POST /locations` - Standort erstellen
- `POST /catalog/disciplines` - Disziplin erstellen
- `POST /catalog/levels` - Level erstellen
- `POST /catalog/class-types` - Kursart erstellen
- `POST /members` - Mitglied erstellen
- `GET /members/:id` - Mitglied abrufen
- `POST /classes` - Kurs erstellen (mit RRULE)
- `GET /classes?from&to&location` - Kurse filtern

## 🔒 Multi-Tenancy

Die Anwendung implementiert Multi-Tenancy über `org_id`:
- Alle Kern-Tabellen haben `org_id`
- API-Guards filtern automatisch nach Tenant aus Session
- RLS-Pattern für Sicherheit

## 🎨 UI Components

Shared UI-Komponenten in `packages/ui` basierend auf shadcn/ui.

## 📚 Weitere Dokumentation

Siehe `dojoos-spec.md` für die vollständige Projektspezifikation.

## 🐛 Troubleshooting

### Port bereits belegt?
- Web läuft auf Port 3000
- API läuft auf Port 3001
- Ändere in `.env` oder `apps/*/package.json`

### Prisma Fehler?
```bash
pnpm db:generate
pnpm db:migrate reset
pnpm db:seed
```

### pnpm nicht installiert?
```bash
npm install -g pnpm
```

