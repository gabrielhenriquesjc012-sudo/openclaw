-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS marketing;

-- CreateTable
CREATE TABLE "marketing"."conversions" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "user_id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "funnel" TEXT NOT NULL,
    "revenue" DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT "conversions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_conversions_created" ON "marketing"."conversions" ("created_at");
CREATE INDEX "idx_conversions_source" ON "marketing"."conversions" ("source");

-- Grant
GRANT ALL ON SCHEMA marketing TO neondb_owner;
GRANT ALL ON ALL TABLES IN SCHEMA marketing TO neondb_owner;
