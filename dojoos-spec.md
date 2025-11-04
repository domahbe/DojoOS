# DojoOS – Komplettverwaltung für Kampfsportschulen (Spezifikation)

## 1) Vision
Ein schlankes, sicheres „Mini‑SAP“ speziell für Kampfsportschulen: Mitglieder, Verträge, Zahlungen, Kurse, Trainer, Gürtelgrade, Anwesenheit, Reporting – alles in einem System. Web‑App + optionales Kiosk/Tablet am Empfang und Self‑Service für Mitglieder.

---

## 2) Stakeholder & Rollen
- **Owner/Admin**: volle Rechte, Preis-/Kurs-/Personalsteuerung, Reporting.
- **Manager**: Tagesgeschäft, Verträge, Mahnwesen, Kursplanung.
- **Trainer/Coach**: Anwesenheit erfassen, Gürtelprüfungen, Trainingsnotizen.
- **Frontdesk**: Check‑in, Probetrainings, Merchandise-Verkauf.
- **Mitglied/Eltern**: Self‑Service (Daten, Vertrag, Zahlungen, Kursbuchung), Nachrichten.
- **Buchhaltung/Steuerberater**: Export (GoBD/DATEV), Auswertungen.

---

## 3) Kernmodule (MVP → später „Pro“)
**Konfigurierbarkeit als Leitprinzip**: Disziplinen, Level, Kursarten, Standorte, Tarife, Vertragsklauseln, Zahlungsprodukte und Prüfungsregeln sind **nicht hardcodiert**, sondern in einer **„Katalog & Regeln“-Schicht** pflegbar (Admin-UI). Jede Entität unterstützt **Custom Fields** (JSON) + **Tags**.

1) **Mitgliederverwaltung (CRM)**
   - Stammdaten, Einverständnisse (DSGVO), SEPA‑Mandat, Notfallkontakte.
   - Lead → Probetraining → Mitglied (Funnel), Segmentierung & Tags.
   - **Familien-/Haushaltskonten**: mehrere Mitglieder, ein Zahler.

2) **Verträge & Zahlungen**
   - Tarifmodelle (monatlich, jährlich, flexible Laufzeiten), Kündigungsfristen, Pausen/Freeze, **Rabatte & Promotions**.
   - **Zahlprodukte**: Abos, **10er‑Karten / Credits**, Drop‑in, Prüfungsgebühr.
   - **Zahlmethoden**: **SEPA** (GoCardless), Karte/Wallet (Stripe), Bar vor Ort, Rechnung/Vorkasse.
   - Dunning/Mahnläufe inkl. **SEPA‑Spezifika** (Pre‑Notification, Retries, R‑Codes Handling).

3) **Kurse, Termine & Ressourcen**
   - Kurspläne pro Standort/Matte, Kapazitäten, Wartelisten, Ferien-/Feiertagsregeln.
   - Disziplin **frei definierbar** (Boxen, Kickboxen, BJJ, MMA, „Kickboxen Teens“…), Level & **Altersspannen**.
   - Buchung/Check‑in via App/QR; **Creditverbrauch** (z. B. 1 Credit pro Besuch), No‑Show‑Regeln.

4) **Anwesenheit & Check‑in**
   - QR‑Code/Barcode/Name, Live‑Kapazitäten, No‑Show‑Handling.
   - **Offline‑tolerant** (Kiosk PWA mit Queue & späterem Sync).

5) **Gürtel-/Graduierungsmanagement**
   - Disziplin-spezifische **Prüfungsmatrizen** (frei konfigurierbar), Gebühren, Zertifikate.
   - Prüfungsinvite/Slotting, Trainer‑Bewertungen, Outcome‑Statistik.

6) **Trainerplanung & Payroll‑Basis**
   - Schichten, Vertretungen, Verfügbarkeiten; Honorarmodelle (pro Kurs, pro Stunde, fix).
   - **Zeiterfassung light** & Export.

7) **Kommunikation**
   - Vorlagen (E‑Mail/SMS/Push), Segmentierung, Automationen (Welcome, Prüfung, Mahnung).
   - **Mehrsprachigkeit/i18n** der Vorlagen; Platzhalter & Bedingungen.

8) **Shop/Inventar (Pro)**
   - Merchandise + **POS light** (Bar/Karte), Belege, Lager.
   - **Kassenrecht (DE/KassenSichV)** optional per Erweiterung.

9) **Reporting & Analytics**
   - MRR/ARR, Churn, Cohorts, Kursauslastung, Zahlungsmoral, Kampagnen‑ROI.
   - **Per Standort/Trainer/Disziplin/Level** filterbar.

10) **Buchhaltung & Exporte**
   - DATEV-/CSV‑Exporte, GoBD‑Belegarchiv, USt‑Sätze pro Produkt.
   - **Steuerregeln per Standort** (Inland/EU, reduzierte Sätze z. B. für Kinderkurse).

---

## 4) Datenmodell (vereinfachtes ERD)
**Organisation**(id, name, settings_json)

**Standort**(id, org_id, name, adresse, timezone, steuerprofil_json)

**Katalog**
- **Disziplin**(id, org_id, name, tags)
- **Level**(id, org_id, name, min_age?, max_age?, order)
- **Kursart**(id, org_id, name, konsum_typ) // abo_only | credit | dropin

**Mitglied**(id, org_id, …, haushalt_id?, custom_json, status)
**Haushalt**(id, org_id, zahlender_mitglied_id)
**Lead**(id, org_id, quelle, kampagne, kontaktinfo, notizen, zustand)

**Tarif**(id, org_id, name, preis_monat, laufzeit_monate, zugriffsregeln_json, kredit_budget?)
**Produkt**(id, org_id, typ, name, preis, steuer, metadata_json) // 10er-Karte, Drop‑in, Prüfung

**Vertrag**(id, org_id, mitglied_id, tarif_id, start, ende, status, kuendigungsfrist, freeze_regeln_json)
**Zahlkonto**(id, org_id, mitglied_id, methode, provider, mandate_id?, last4?, status)

**Rechnung**(id, org_id, nummer, mitglied_id, summe, periode_von, periode_bis, positionen_json, pdf_url, ust_details)
**Zahlung**(id, org_id, rechnung_id, methode, betrag, faellig_am, bezahlt_am, status, provider_payload)

**Kurs**(id, org_id, standort_id, disziplin_id, level_id?, kursart_id, trainer_id, rrule, kapazitaet, credit_kosten?, altersrange?, sichtbarkeit)
**Buchung**(id, org_id, kurs_id, mitglied_id, status, quelle, credit_verbrauch?)
**Anwesenheit**(id, org_id, kurs_id, mitglied_id, checkin_at, quelle)

**Belt**(id, org_id, disziplin_id, name, rang)
**Pruefung**(id, org_id, mitglied_id, disziplin_id, belt_id, datum, bestanden, gebuehr, protokoll_url)

**Trainer**(id, org_id, name, email, rolle, honorar_modell, standorte_json)
**Nachricht**(id, org_id, segment, kanal, betreff, inhalt, status, gesendet_am)
**AuditLog**(id, org_id, actor_id, entity, entity_id, aktion, payload, timestamp)

---

## 5) Architekturvorschlag
- **Frontend**: Next.js (App Router), Tailwind, shadcn/ui, **i18n** (next-intl), Theming/Branding per Tenant.
- **Backend**: NestJS (Node), REST+GraphQL, **Prisma** ORM, **Multi‑Tenant** via org_id + RLS.
- **DB**: PostgreSQL (RLS), JSONB für Custom Fields, Partitionierung für Events/Attendance.
- **Auth**: Auth.js/NextAuth (E‑Mail/Passwort, Magic Link), 2FA (TOTP), strikte RBAC.
- **Dateien**: S3‑kompatibel (z. B. Cloudflare R2) für Rechnungen/Protokolle.
- **Zahlungen**: Stripe (Karte/Wallet, Terminal optional), GoCardless (SEPA) inkl. **Mandatsverwaltung & Pre‑Notification**.
- **Kommunikation**: Resend/Sendgrid (Mail), vonage/twilio (SMS), Push (FCM/WebPush).
- **Infra**: Vercel (FE), Fly.io/Render (BE) oder Docker/VPS; IaC (Terraform). **Feature Flags** (Unleash).
- **Observability**: OpenTelemetry, Sentry, ClickHouse/Metabase für Analytics.
- **Erweiterbarkeit**: **Webhook & Plugin‑Schnittstelle** (z. B. KassensichV‑Adapter).

---

## 6) Sicherheit & Compliance
- **DSGVO**: AV‑Verträge, Datenminimierung, Löschkonzept, Betroffenenrechte (Export/Deletion Self‑Service), Privacy by Default.
- **Zugriff**: RLS + RBAC (Least Privilege), Standort‑Scoped Berechtigungen (Trainer sieht nur eigene Standorte/Kurse).
- **2FA** für Admin/Manager, IP‑Rate‑Limits, Bot‑Schutz, Secrets Rotation.
- **GoBD/Belegarchiv**: Unveränderbarkeit, Zeitstempel, Hash‑Kette (Pro); **KassenSichV** optional.
- **Backups & DR**: PITR, tägliche Offsite‑Backups, Restore‑Runbooks, Chaos‑Tests.

---

## 7) MVP‑Umfang (12–16 Wochen, 4 Meilensteine)
**M1 – Fundament & Konfiguration (Woche 1–4)**
- Auth/RBAC, Multi‑Tenant, Standorte, **Katalog‑Editor** (Disziplin/Level/Kursart), Custom Fields.
- Mitgliederstamm, Haushalte, Tarife, **SEPA‑Mandatsanlage**.

**M2 – Produkte, Verträge & Payments (Woche 5–8)**
- Abo‑Tarife, **10er‑Karten/Credits**, Drop‑in Produkte; Rechnungs‑PDFs.
- Stripe (Karte/Wallet) + GoCardless (SEPA) inkl. Pre‑Notification, Dunning‑Basics.

**M3 – Kurse, Buchung & Check‑in (Woche 9–12)**
- Kursplaner (RRULE), Buchungen, Kapazität & Warteliste, **Creditverbrauch**.
- QR‑Kiosk PWA (offline‑tolerant), Attendance Export, No‑Show‑Regeln.

**M4 – Gürtel, Reporting & Automationen (Woche 13–16)**
- Prüfungsmanagement, Zertifikat‑PDF, Prüfungsmatrix je Disziplin.
- Dashboards (MRR, Auslastung, Churn, Zahlungsmoral), Automationen (Welcome/Mahnung).

> **Stretch**: Trainerplanung/Zeiterfassung, POS‑Terminal, Eltern‑Accounts/i18n Portal.

---

## 8) UI‑Skelett (Seiten)
- **Admin**: Dashboard, Katalog (Disziplin/Level/Kursarten), Mitglieder/Haushalte, Leads, Verträge, Produkte (Abo/Credits/Drop‑in/Prüfung), Rechnungen & Zahlkonten, Kursplan, Buchungen, Check‑in, Prüfungen, Trainer, Kommunikation, Reports, Einstellungen (Branding, i18n), Audit‑Log.
- **Mitglieder‑Portal**: Mein Vertrag/Produkte, Zahlungen, **Credits/10er‑Karte**, Kursbuchung, QR‑Code, Nachrichten.
- **Kiosk/Tablet**: Vollbild Check‑in, Live‑Kursübersicht, Offline‑Queue.

---

## 9) API‑Skizze (REST)
- `POST /orgs` – Organisation anlegen; `PATCH /orgs/:id/settings`
- **Katalog**: `POST /catalog/disciplines|levels|class-types` (CRUD)
- `POST /members` | `GET /members/:id`; **/households** CRUD
- `POST /products` (abo|credit|dropin|exam)
- `POST /contracts` – starten/kündigen/pausieren | `POST /credits/grant`
- `POST /invoices` – erstellen; `GET /invoices/:id/pdf`
- `POST /payment-methods` – SEPA Mandat/Stripe PM anlegen
- `POST /classes` – RRULE; `GET /classes?from&to&location`
- `POST /bookings` – buchen/cancel; Warteliste; **credit_check=true**
- `POST /checkins` – QR → Attendance
- `POST /belts` + `POST /exams`
- `POST /messages` – Kampagnen; `POST /webhooks` – Outbound

---

## 10) Reports (erste 8 KPIs)
1. Aktive Mitglieder (gesamt/by Tarif/Standort)
2. MRR/ARPU + Churn/Net‑Churn (Cohorts)
3. Kursauslastung (Ø, by Kurs/Trainer/Disziplin/Level/Zeitslot)
4. Attendance‑Frequenz je Mitglied (Retention/Stickiness)
5. Offene Posten/Mahnstatus & SEPA‑Rückläuferquote
6. Lead‑Konversion nach Quelle
7. Credit‑Verbrauch & No‑Show‑Rate
8. Prüfungsquote & Durchfallgründe

---

## 11) Recht, DSGVO & Onboarding
- AVV mit Subprozessoren (Stripe, GoCardless, Mail‑Provider, Hosting).
- Granulare Einwilligungen (Marketing, Fotos/Videos, Minderjährige/Elternzustimmung), **Minderjährigen‑Workflow**.
- Datenaufbewahrung & Löschfristen (Zahlungsdaten 10 Jahre, Trainingsdaten konfigurierbar).
- **Portabilität/Export**: JSON/CSV pro Mitglied + **Mass‑Import** (Excel/CSV) für Onboarding.

---

## 12) Hosting & DevOps
- Monorepo (Turborepo): `apps/web` (Next.js), `apps/api` (NestJS), `packages/ui`, `packages/config` (shared Schemas/Types).
- CI/CD: GitHub Actions, Preview Deployments, DB‑Migrations (Prisma), Daten‑Seeds (Demo‑Tenant).
- Staging/Prod, Feature Flags, E2E (Playwright), Contract‑Tests (Pact), Load‑Tests (k6).

---

## 13) Beispiel‑Backlog (erste 20 Issues)
- FE: Auth + Organisations‑Onboarding (Branding, i18n)
- BE: Multi‑Tenant Enforcement (RLS + Guards)
- FE: Katalog‑Editor (Disziplin/Level/Kursarten)
- BE: Schema `catalog_*` + JSONB Custom Fields
- FE: Mitgliederliste (+ Suche/Filter, Haushalte)
- BE: Members CRUD + Prisma Schema v1
- BE: Produkte (Abo/Credit/Drop‑in/Prüfung) + Steuerprofile
- FE: Vertragsanlage Wizard (SEPA Mandat/Stripe PM)
- BE: Rechnungsservice + PDF (Puppeteer)
- BE: SEPA GoCardless Adapter + Pre‑Notification + Dunning
- FE: Kurskalender (Wochenansicht, RRULE Builder)
- BE: Buchungen, Kapazitätsregeln, Warteliste, **Credit‑Engine**
- FE: QR‑Kiosk (Fullscreen PWA, Offline Queue)
- BE: Check‑in Endpoint + Attendance Table
- BE: Gürtel/Disziplinen, Prüfungen CRUD + Zertifikat PDF
- FE: Reports Dashboard (MRR, Auslastung, Churn, Credits)
- BE: Mail/SMS Versand + Vorlagen + Variablen
- SecOps: RBAC, AuditLog, RLS‑Policies & Tests
- Ops: Backups, Restore‑Test, Monitoring/Alerts
- Import: CSV‑Wizard für Mitglieder/Verträge/Kredite
