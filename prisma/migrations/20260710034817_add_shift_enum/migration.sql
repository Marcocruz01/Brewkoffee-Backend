/*
  Warnings:

  - Added the required column `schedule` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Shift" AS ENUM ('MORNING', 'EVENING', 'FULL');

-- AlterTable
ALTER TABLE "User" DROP COLUMN "schedule",
ADD COLUMN     "schedule" "Shift" NOT NULL;
