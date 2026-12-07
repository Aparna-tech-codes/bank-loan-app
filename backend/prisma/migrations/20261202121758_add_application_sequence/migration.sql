/*
  Warnings:

  - A unique constraint covering the columns `[applicationNumber]` on the table `LoanApplication` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Bank` table without a default value. This is not possible if the table is not empty.
  - Added the required column `applicationNumber` to the `LoanApplication` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `LoanApplication` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `LoanApplication` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "LoanApplication" DROP CONSTRAINT "LoanApplication_bankId_fkey";

-- AlterTable
ALTER TABLE "Bank" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "LoanApplication" ADD COLUMN     "applicationNumber" TEXT NOT NULL,
ADD COLUMN     "bankLoanProductId" TEXT,
ADD COLUMN     "purpose" TEXT,
ADD COLUMN     "requestedAmount" DOUBLE PRECISION,
ADD COLUMN     "submittedAt" TIMESTAMP(3),
ADD COLUMN     "tenureMonths" INTEGER,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "employmentType" DROP NOT NULL;

-- AlterTable
ALTER TABLE "OTP" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "BankLoanProduct" (
    "id" TEXT NOT NULL,
    "bankId" TEXT NOT NULL,
    "loanType" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "config" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BankLoanProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ApplicationSequence" (
    "bankCode" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "value" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ApplicationSequence_pkey" PRIMARY KEY ("bankCode","year")
);

-- CreateIndex
CREATE INDEX "BankLoanProduct_bankId_idx" ON "BankLoanProduct"("bankId");

-- CreateIndex
CREATE UNIQUE INDEX "BankLoanProduct_bankId_loanType_key" ON "BankLoanProduct"("bankId", "loanType");

-- CreateIndex
CREATE UNIQUE INDEX "LoanApplication_applicationNumber_key" ON "LoanApplication"("applicationNumber");

-- CreateIndex
CREATE INDEX "LoanApplication_userId_idx" ON "LoanApplication"("userId");

-- CreateIndex
CREATE INDEX "LoanApplication_bankId_idx" ON "LoanApplication"("bankId");

-- CreateIndex
CREATE INDEX "LoanApplication_bankLoanProductId_idx" ON "LoanApplication"("bankLoanProductId");

-- CreateIndex
CREATE INDEX "LoanApplication_loanType_idx" ON "LoanApplication"("loanType");

-- CreateIndex
CREATE INDEX "LoanApplication_status_idx" ON "LoanApplication"("status");

-- CreateIndex
CREATE INDEX "LoanApplication_userId_bankId_idx" ON "LoanApplication"("userId", "bankId");

-- CreateIndex
CREATE INDEX "OTP_mobile_idx" ON "OTP"("mobile");

-- AddForeignKey
ALTER TABLE "BankLoanProduct" ADD CONSTRAINT "BankLoanProduct_bankId_fkey" FOREIGN KEY ("bankId") REFERENCES "Bank"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_bankId_fkey" FOREIGN KEY ("bankId") REFERENCES "Bank"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_bankLoanProductId_fkey" FOREIGN KEY ("bankLoanProductId") REFERENCES "BankLoanProduct"("id") ON DELETE SET NULL ON UPDATE CASCADE;
