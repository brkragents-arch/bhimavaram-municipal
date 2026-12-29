-- ============================================================================
-- Bhimavaram Municipal Ward Governance & Civic Issue Management Portal
-- PostgreSQL 16 + PostGIS 3.4 Production Database Schema
-- Supports: 52 Election Wards, 4-Agent AI Pipeline, 5-Stage RBAC State Machine,
--           AP SSR Costing/BOQ, Multi-Year Budget Reconciliation & Audit Logs
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Administrative Roles & Pipeline State Enums
CREATE TYPE user_role AS ENUM (
  'CITIZEN',
  'REVENUE_INSPECTOR',
  'WARD_COUNCILLOR',
  'SECTION_HEAD',
  'COUNCIL_COMMISSIONER'
);

CREATE TYPE ticket_stage AS ENUM (
  'SUBMITTED',           -- Stage 1: Citizen submitted + AI Triage/Cost/Priority
  'TECH_VERIFIED',       -- Stage 2: Section Head verified BOQ & feasibility
  'COUNCIL_APPROVED',    -- Stage 3: Municipal Council approved with budget lock
  'WORK_ORDER_ISSUED',   -- Stage 4: Official digital Work Order issued to contractor
  'EXECUTION_CLOSED',    -- Stage 5: Field inspections 100% + final payment released
  'RETURNED_FOR_REVIEW',
  'REJECTED'
);

CREATE TYPE civic_department AS ENUM (
  'ROADS',
  'WATER_SUPPLY',
  'SANITATION',
  'STREETLIGHTS',
  'DRAINAGE'
);

-- 2. Spatial Wards Table (52 Official Gazette Wards of Bhimavaram)
CREATE TABLE wards (
  ward_no           INTEGER PRIMARY KEY CHECK (ward_no BETWEEN 1 AND 52),
  name_en           VARCHAR(180) NOT NULL,
  name_te           VARCHAR(180) NOT NULL,
  zone              VARCHAR(60) NOT NULL,
  population        INTEGER NOT NULL DEFAULT 3250,
  households        INTEGER NOT NULL DEFAULT 860,
  councillor_name   VARCHAR(150),
  councillor_party  VARCHAR(20),
  ri_name           VARCHAR(150),
  property_tax_demand_lakhs NUMERIC(10, 2) DEFAULT 0,
  property_tax_coll_lakhs   NUMERIC(10, 2) DEFAULT 0,
  boundary          GEOMETRY(Polygon, 4326) NOT NULL,
  centroid          GEOMETRY(Point, 4326) NOT NULL,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_wards_boundary_gist ON wards USING GIST (boundary);

-- 3. Citizens & Identity Verification Registry
CREATE TABLE citizens (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name         VARCHAR(160) NOT NULL,
  phone             VARCHAR(15) NOT NULL UNIQUE,
  id_type           VARCHAR(20) NOT NULL CHECK (id_type IN ('AADHAAR', 'VOTER_ID')),
  id_number_masked  VARCHAR(32) NOT NULL,
  id_hash           VARCHAR(128) NOT NULL,
  verified          BOOLEAN NOT NULL DEFAULT FALSE,
  preferred_lang    VARCHAR(10) NOT NULL DEFAULT 'te-IN',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. AP Standard Schedule of Rates (SSR 2026-27) Catalog
CREATE TABLE ssr_rate_catalog (
  ssr_code          VARCHAR(32) PRIMARY KEY,
  department        civic_department NOT NULL,
  item_description  TEXT NOT NULL,
  unit              VARCHAR(24) NOT NULL,
  rate_inr          NUMERIC(12, 2) NOT NULL,
  fiscal_year       VARCHAR(10) NOT NULL DEFAULT '2026-27',
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Civic Issues / Tickets (Core State Machine Table)
CREATE TABLE civic_tickets (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticket_code         VARCHAR(32) NOT NULL UNIQUE, -- e.g. BVRM-2026-0001
  citizen_id          UUID REFERENCES citizens(id),
  ward_no             INTEGER NOT NULL REFERENCES wards(ward_no),
  department          civic_department NOT NULL,
  title               VARCHAR(240) NOT NULL,
  description         TEXT NOT NULL,
  input_mode          VARCHAR(16) NOT NULL CHECK (input_mode IN ('TEXT', 'VOICE', 'MULTIMODAL')),
  language            VARCHAR(12) NOT NULL DEFAULT 'en-IN',
  voice_transcript    TEXT,
  street_address      TEXT,
  location            GEOMETRY(Point, 4326) NOT NULL,
  stage               ticket_stage NOT NULL DEFAULT 'SUBMITTED',

  -- Agent 1: Duplicate detection
  duplicate_cluster_id UUID,
  duplicate_count     INTEGER NOT NULL DEFAULT 1,

  -- Agent 2: AI Costing & Dynamic Priority (1-100)
  ai_estimated_cost   NUMERIC(14, 2) NOT NULL DEFAULT 0,
  verified_cost       NUMERIC(14, 2),
  boq_items           JSONB NOT NULL DEFAULT '[]'::jsonb,
  priority_score      INTEGER NOT NULL CHECK (priority_score BETWEEN 1 AND 100),
  priority_breakdown  JSONB NOT NULL DEFAULT '{}'::jsonb,
  councillor_override_boost INTEGER NOT NULL DEFAULT 0,
  councillor_note     TEXT,

  -- Agent 3: Routing & SLA Tracking
  assigned_section_head VARCHAR(160) NOT NULL,
  sla_deadline        TIMESTAMPTZ NOT NULL,
  sla_nudge_count     INTEGER NOT NULL DEFAULT 0,
  last_nudge_at       TIMESTAMPTZ,

  -- Stage 4 & 5: Work Order & Execution
  work_order_no       VARCHAR(48) UNIQUE,
  contractor_name     VARCHAR(180),
  completion_pct      INTEGER NOT NULL DEFAULT 0 CHECK (completion_pct BETWEEN 0 AND 100),
  payment_released    BOOLEAN NOT NULL DEFAULT FALSE,

  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tickets_location_gist ON civic_tickets USING GIST (location);
CREATE INDEX idx_tickets_ward_stage ON civic_tickets (ward_no, stage);
CREATE INDEX idx_tickets_priority ON civic_tickets (priority_score DESC);

-- Spatial Duplicate Query Example (250m radius within same department, open tickets):
-- SELECT id, ticket_code, ST_Distance(location::geography, ST_MakePoint($1, $2)::geography) AS dist_m
-- FROM civic_tickets
-- WHERE department = $3 AND stage != 'EXECUTION_CLOSED'
--   AND ST_DWithin(location::geography, ST_MakePoint($1, $2)::geography, 250);

-- 6. Field Inspections (Revenue Inspector / Field Engineer Geo-tagged Evidence)
CREATE TABLE field_inspections (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticket_id         UUID NOT NULL REFERENCES civic_tickets(id) ON DELETE CASCADE,
  inspector_name    VARCHAR(150) NOT NULL,
  inspector_role    user_role NOT NULL,
  phase             VARCHAR(16) NOT NULL CHECK (phase IN ('BEFORE', 'DURING', 'AFTER')),
  completion_pct    INTEGER NOT NULL CHECK (completion_pct BETWEEN 0 AND 100),
  geo_point         GEOMETRY(Point, 4326) NOT NULL,
  photo_url         TEXT,
  remarks           TEXT NOT NULL,
  inspected_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Multi-Year Municipal Budget & Financial Reconciliation
CREATE TABLE municipal_budgets (
  id                  SERIAL PRIMARY KEY,
  fiscal_year         VARCHAR(10) NOT NULL, -- e.g. '2022-23' .. '2026-27'
  department          civic_department NOT NULL,
  allocated_budget    NUMERIC(16, 2) NOT NULL,
  actual_spent        NUMERIC(16, 2) NOT NULL DEFAULT 0,
  committed_works     NUMERIC(16, 2) NOT NULL DEFAULT 0,
  reallocated_delta   NUMERIC(16, 2) NOT NULL DEFAULT 0,
  UNIQUE (fiscal_year, department)
);

-- 8. Immutable Audit Logs (Every Status Change, BOQ Edit, Priority Override, Budget Lock)
CREATE TABLE audit_logs (
  id                BIGSERIAL PRIMARY KEY,
  ticket_id         UUID REFERENCES civic_tickets(id),
  ticket_code       VARCHAR(32),
  actor_role        user_role NOT NULL,
  actor_name        VARCHAR(160) NOT NULL,
  action            VARCHAR(80) NOT NULL,
  from_stage        ticket_stage,
  to_stage          ticket_stage,
  budget_delta_inr  NUMERIC(14, 2) DEFAULT 0,
  payload_snapshot  JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_ticket ON audit_logs (ticket_id, created_at DESC);
