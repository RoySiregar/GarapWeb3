-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Category" AS ENUM ('AIRDROP', 'RETRO_TESTNET', 'GAME');

-- CreateEnum
CREATE TYPE "RewardType" AS ENUM ('CONFIRMED', 'POTENTIAL', 'ESTIMATED');

-- CreateEnum
CREATE TYPE "CostType" AS ENUM ('FREE', 'GAS_ONLY', 'PAID');

-- CreateEnum
CREATE TYPE "Difficulty" AS ENUM ('EASY', 'MEDIUM', 'HARD');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('UPCOMING', 'ACTIVE', 'CLAIMABLE', 'ENDED');

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "logoUrl" TEXT,
    "category" "Category" NOT NULL DEFAULT 'AIRDROP',
    "networks" TEXT[],
    "rewardType" "RewardType" NOT NULL DEFAULT 'POTENTIAL',
    "rewardNote" TEXT,
    "costType" "CostType" NOT NULL DEFAULT 'FREE',
    "difficulty" "Difficulty" NOT NULL DEFAULT 'EASY',
    "status" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE',
    "shortDesc" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "backers" TEXT[],
    "websiteUrl" TEXT,
    "telegramUrl" TEXT,
    "xUrl" TEXT,
    "referralUrl" TEXT,
    "isHot" BOOLEAN NOT NULL DEFAULT false,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Step" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "link" TEXT,

    CONSTRAINT "Step_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsArticle" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "coverUrl" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NewsArticle_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

-- CreateIndex
CREATE INDEX "Project_status_category_idx" ON "Project"("status", "category");

-- CreateIndex
CREATE INDEX "Project_isHot_idx" ON "Project"("isHot");

-- CreateIndex
CREATE INDEX "Project_published_createdAt_idx" ON "Project"("published", "createdAt");

-- CreateIndex
CREATE INDEX "Step_projectId_order_idx" ON "Step"("projectId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "NewsArticle_slug_key" ON "NewsArticle"("slug");

-- CreateIndex
CREATE INDEX "NewsArticle_published_publishedAt_idx" ON "NewsArticle"("published", "publishedAt");

-- AddForeignKey
ALTER TABLE "Step" ADD CONSTRAINT "Step_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
