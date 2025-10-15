# todo.md — FleetOps backend

## 0. Foundations

### ☐ Choose runtime and core libs

- Node 20
- Express 5
- PostgreSQL 15
- Prisma ORM
- Zod for validation
- JWT for auth and bcrypt for hashing
- Pino or Winston for logging
- Vitest and Supertest for tests

### ☐ Create repo and base folders

- root
- client
- server
  - src
    - core
    - modules
    - tests
  - prisma

### ☐ Add server env template

- server/.env.example with DATABASE_URL JWT_SECRET NODE_ENV PORT

### ☐ Define coding standards

- ES modules
- relative paths only
- no semicolons in code style
- Prettier and ESLint configs documented

**Done when** repo structure exists and env template is committed

## 1. Data model and database

### ☐ Draft entity list

- users roles user_roles
- trucks trailers drivers driver_assignments
- maintenance_orders maintenance_tasks
- odometer_readings fuel_logs
- shippers consignees locations
- loads load_stops documents
- invoices payments expenses

### ☐ Translate entities to Prisma schema

### ☐ Define indexes and unique constraints

- unitNumber vin refNumber email

### ☐ Create initial migration

### ☐ Seed base data

- roles admin dispatcher driver mechanic accounting
- one admin user
- one truck one driver one load

**Done when** migration and seed run clean on a fresh database

## 2. Server skeleton

### ☐ Boot Express app with JSON parser CORS Helmet

### ☐ Add health endpoint GET /health

### ☐ Central error handler and error classes

### ☐ Logger with request id and request logging

### ☐ Prisma client wrapper and connection lifecycle

### ☐ OpenAPI scaffolding and Swagger UI at /docs

**Done when** app starts and /health and /docs respond

## 3. Authentication and RBAC

### ☐ Password rules and hashing strategy

### ☐ JWT access and refresh tokens

- rotation rules and expiry policy
- token storage rules

### ☐ Role based access control

- requireAuth middleware
- requireRole helper

### ☐ Routes

- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout
- GET /me

**Done when** protected route rejects anonymous and accepts valid tokens

## 4. Core fleet modules

### 4.1 Trucks

#### ☐ Endpoints

- POST /trucks
- GET /trucks with pagination and filters
- GET /trucks/:id
- PATCH /trucks/:id
- POST /trucks/:id/odometer

#### ☐ Validation with zod for all inputs

#### ☐ Indexes on unitNumber and vin

### 4.2 Drivers

#### ☐ Endpoints

- POST /drivers
- GET /drivers
- GET /drivers/:id
- PATCH /drivers/:id
- POST /drivers/:id/assign
- POST /drivers/:id/unassign

#### ☐ Assignment rules

- a driver has at most one active assignment
- endDate required on unassign

### 4.3 Loads

#### ☐ Endpoints

- POST /loads
- GET /loads with filters status driverId truckId date range
- GET /loads/:id returns stops and documents
- PATCH /loads/:id status transitions planned dispatched in_transit delivered canceled
- POST /loads/:id/stops
- POST /loads/:id/assign driverId and truckId
- POST /loads/:id/documents metadata only

#### ☐ Business rules

- stop sequence integrity
- at least one pickup and one drop
- delivered loads are read only except documents

**Done when** trucks drivers loads support full CRUD and happy path flows

## 5. Maintenance and fuel

### 5.1 Maintenance

#### ☐ Endpoints

- POST /maintenance/orders
- GET /maintenance/orders with status and truckId filters
- PATCH /maintenance/orders/:id close with totals
- POST /maintenance/orders/:id/tasks add or update task rows

#### ☐ Metrics

- cost per mile
- mean distance between failures

### 5.2 Fuel

#### ☐ Endpoints

- POST /fuel
- GET /fuel with driverId truckId date range

#### ☐ Derived values

- mpg per fill
- rolling 90 day mpg

**Done when** reports expose totals and derived metrics for a truck and for fleet

## 6. Documents and storage

### ☐ Decide storage strategy

- start with local disk path
- plan S3 compatible adapter later

### ☐ Metadata only in DB

- kind url uploadedAt relations

### ☐ Endpoints

- POST /documents create metadata and return upload plan
- GET /documents/:id read metadata

### ☐ Virus scan hook placeholder and file type allow list

**Done when** a load shows related document links

## 7. Accounting basics

### ☐ Invoices

- POST /invoices from load
- GET /invoices with status filter
- PATCH /invoices/:id mark paid

### ☐ Payments

- POST /payments with invoice relation

### ☐ Expenses

- POST /expenses
- GET /expenses with filters

### ☐ Summaries

- revenue vs expenses by month
- aging for unpaid invoices

**Done when** JSON reports match seeded scenarios

## 8. Search filters and pagination

### ☐ Define a shared query contract

- page pageSize sortBy sortDir filters

### ☐ Build pagination helper for Prisma

### ☐ Apply to all list endpoints

### ☐ Add text search on refNumber unitNumber and names

**Done when** lists return consistent shapes with total count and pages

## 9. Observability and ops

### ☐ Structured logging with request id

### ☐ Error response format with trace id

### ☐ Metrics endpoint at /metrics in Prometheus format

### ☐ Liveness and readiness checks

### ☐ Security hardening

- rate limit on auth routes
- strict CORS policy
- Helmet configuration
- Prisma timeouts and connection limits

**Done when** logs are readable and metrics export works under load

## 10. Testing

### ☐ Unit tests for services and validators

### ☐ Integration tests with Supertest against a test database

### ☐ Test data factories and seed helpers

### ☐ Coverage thresholds for core modules

### ☐ CI pipeline that runs lint typecheck and tests

**Done when** CI is green on a clean clone

## 11. Dev workflow and tooling

### ☐ NPM scripts for dev build test lint typecheck format

### ☐ Husky pre commit hook for lint and format

### ☐ Example .env files and onboarding steps in README

### ☐ Makefile or task runner aliases for common flows

**Done when** a new contributor can run the API in under ten minutes

## 12. API contract for frontend

### ☐ Finalize OpenAPI spec with response schemas

### ☐ Document auth flow and token refresh rules

### ☐ Example requests and responses

- create load
- assign driver and truck
- upload proof of delivery metadata
- close load and generate invoice

### ☐ Publish a generated client or shared DTOs if using workspaces

**Done when** frontend can consume the documented contract without guessing

## 13. Packaging and deployment

### ☐ Dockerfile for server with multi stage build

### ☐ docker compose for Postgres and pgAdmin

### ☐ Healthcheck in compose

### ☐ Migration on container start strategy

### ☐ Runtime env doc for production

**Done when** one command brings up DB and API locally in containers

## Acceptance checklist before frontend starts

- [ ] Auth and RBAC stable
- [ ] Trucks drivers loads complete with validations
- [ ] Reports for maintenance and fuel return correct data
- [ ] Documents metadata attached to loads and trucks
- [ ] Accounting endpoints produce expected totals
- [ ] Search pagination and sorting consistent across lists
- [ ] OpenAPI accurate and hosted at /docs
- [ ] CI green and docker compose up works on a clean machine
