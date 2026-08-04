/*
  Warnings:

  - The values [INSIDE] on the enum `TableZone` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "TableZone_new" AS ENUM ('INDOOR', 'OUTDOOR', 'TERRACE', 'BAR');
ALTER TABLE "Table" ALTER COLUMN "zone" TYPE "TableZone_new" USING ("zone"::text::"TableZone_new");
ALTER TYPE "TableZone" RENAME TO "TableZone_old";
ALTER TYPE "TableZone_new" RENAME TO "TableZone";
DROP TYPE "public"."TableZone_old";
COMMIT;
