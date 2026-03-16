import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1773657131309 implements MigrationInterface {
    name = 'InitSchema1773657131309'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "reviews" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "reviewerId" uuid, "roomId" uuid, "bookingId" uuid, "overallRating" numeric(3,2) NOT NULL, "cleanlinessRating" numeric(3,2), "accuracyRating" numeric(3,2), "checkInRating" numeric(3,2), "communicationRating" numeric(3,2), "locationRating" numeric(3,2), "valueRating" numeric(3,2), "content" text NOT NULL, "hostResponse" text, "hostRespondedAt" TIMESTAMP, "images" jsonb NOT NULL DEFAULT '[]', "isPublished" boolean NOT NULL DEFAULT true, "isHidden" boolean NOT NULL DEFAULT false, "helpfulCount" integer NOT NULL DEFAULT '0', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "CHK_c8b87c7a09e0db665d8cb86d8b" CHECK ("overallRating" >= 1 AND "overallRating" <= 5), CONSTRAINT "PK_231ae565c273ee700b283f15c1d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_f9238c3e3739dc40322f577fc4" ON "reviews" ("reviewerId") `);
        await queryRunner.query(`CREATE INDEX "IDX_b77171004af120c3775c45a2e1" ON "reviews" ("roomId") `);
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('guest', 'host', 'admin')`);
        await queryRunner.query(`CREATE TYPE "public"."users_authprovider_enum" AS ENUM('local', 'google', 'facebook')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "fullName" character varying(100) NOT NULL, "email" character varying(255) NOT NULL, "password" character varying, "phone" character varying(20), "avatarUrl" character varying(500), "bio" text, "role" "public"."users_role_enum" NOT NULL DEFAULT 'guest', "authProvider" "public"."users_authprovider_enum" NOT NULL DEFAULT 'local', "authProviderId" character varying, "emailVerifyAt" TIMESTAMP, "isActive" boolean NOT NULL DEFAULT true, "lastLoginAt" TIMESTAMP, "notificationPreferences" json, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users" ("email") `);
        await queryRunner.query(`CREATE TYPE "public"."bookings_status_enum" AS ENUM('pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled', 'rejected', 'expired')`);
        await queryRunner.query(`CREATE TYPE "public"."bookings_paymentstatus_enum" AS ENUM('pending', 'paid', 'partially_refunded', 'fully_refunded', 'failed')`);
        await queryRunner.query(`CREATE TYPE "public"."bookings_cancellationpolicy_enum" AS ENUM('flexible', 'moderate', 'strict')`);
        await queryRunner.query(`CREATE TABLE "bookings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "bookingCode" character varying(20) NOT NULL, "guestId" uuid, "roomId" uuid, "checkInDate" date NOT NULL, "checkOutDate" date NOT NULL, "totalNights" integer NOT NULL, "numGuests" integer NOT NULL DEFAULT '1', "numAdults" integer NOT NULL DEFAULT '0', "numChildren" integer NOT NULL DEFAULT '0', "numInfants" integer NOT NULL DEFAULT '0', "pricePerNight" numeric(12,2) NOT NULL, "cleaningFee" numeric(12,2) NOT NULL DEFAULT '0', "serviceFee" numeric(12,2) NOT NULL DEFAULT '0', "taxAmount" numeric(12,2) NOT NULL DEFAULT '0', "totalAmount" numeric(12,2) NOT NULL, "refundAmount" numeric(12,2) NOT NULL DEFAULT '0', "status" "public"."bookings_status_enum" NOT NULL DEFAULT 'pending', "paymentStatus" "public"."bookings_paymentstatus_enum" NOT NULL DEFAULT 'pending', "cancellationPolicy" "public"."bookings_cancellationpolicy_enum" NOT NULL DEFAULT 'moderate', "confirmedAt" TIMESTAMP, "cancelledAt" TIMESTAMP, "checkedInAt" TIMESTAMP, "checkedOutAt" TIMESTAMP, "guestNote" text, "hostNote" text, "cancellationReason" text, "cancelledBy" character varying, "paymentIntentId" character varying, "paidAt" TIMESTAMP, "hasReview" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_4518ea74b559982127da726e896" UNIQUE ("bookingCode"), CONSTRAINT "CHK_7da1f2e5853dadc81adca86187" CHECK ("checkOutDate" > "checkInDate"), CONSTRAINT "PK_bee6805982cc1e248e94ce94957" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_04333729da5c60f7609b5fd50a" ON "bookings" ("checkInDate", "checkOutDate") `);
        await queryRunner.query(`CREATE INDEX "IDX_48b267d894e32a25ebde4b207a" ON "bookings" ("status") `);
        await queryRunner.query(`CREATE INDEX "IDX_0172b36e4e054d6ebb819d58ef" ON "bookings" ("roomId") `);
        await queryRunner.query(`CREATE INDEX "IDX_28306518087b40a95df05a4362" ON "bookings" ("guestId") `);
        await queryRunner.query(`CREATE TYPE "public"."rooms_roomtype_enum" AS ENUM('entire_place', 'private_room', 'shared_room', 'hotel_room')`);
        await queryRunner.query(`CREATE TYPE "public"."rooms_status_enum" AS ENUM('active', 'inactive', 'pending_review', 'suspended')`);
        await queryRunner.query(`CREATE TABLE "rooms" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(200) NOT NULL, "description" text NOT NULL, "roomType" "public"."rooms_roomtype_enum" NOT NULL DEFAULT 'entire_place', "status" "public"."rooms_status_enum" NOT NULL DEFAULT 'active', "address" character varying(255) NOT NULL, "city" character varying(100) NOT NULL, "district" character varying(100) NOT NULL, "country" character varying(100) NOT NULL, "latitude" numeric(10,7), "longitude" numeric(10,7), "pricePerNight" numeric(12,2) NOT NULL, "weekendPrice" numeric(12,2), "cleaningFee" numeric(12,2), "serviceFee" numeric(12,2), "minNights" integer NOT NULL DEFAULT '0', "maxNights" integer, "maxGuests" integer NOT NULL DEFAULT '1', "bedrooms" integer NOT NULL DEFAULT '1', "beds" integer NOT NULL DEFAULT '1', "bathrooms" integer NOT NULL DEFAULT '1', "amenities" jsonb NOT NULL DEFAULT '[]', "images" jsonb NOT NULL DEFAULT '[]', "houseRules" jsonb, "avgRating" numeric(3,2) NOT NULL DEFAULT '0', "totalReviews" integer NOT NULL DEFAULT '0', "totalBookings" integer NOT NULL DEFAULT '0', "isFeatured" boolean NOT NULL DEFAULT false, "isTrending" boolean NOT NULL DEFAULT false, "hostId" uuid, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_0368a2d7c215f2d0458a54933f2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_6c939085068c5539bad393be6b" ON "rooms" ("hostId") `);
        await queryRunner.query(`CREATE INDEX "IDX_e0978bc1692ab0a81b838a43e1" ON "rooms" ("pricePerNight") `);
        await queryRunner.query(`CREATE INDEX "IDX_4d2c9b3f197d19741071722b3e" ON "rooms" ("latitude", "longitude") `);
        await queryRunner.query(`CREATE INDEX "IDX_ad0cd3dbea5f0b475acdc71dd6" ON "rooms" ("city") `);
        await queryRunner.query(`CREATE TABLE "wishlists" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" uuid NOT NULL, "roomId" uuid NOT NULL, "collectionName" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_81c3547accb4d0dac9d9c86201b" UNIQUE ("userId", "roomId"), CONSTRAINT "PK_d0a37f2848c5d268d315325f359" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_f9238c3e3739dc40322f577fc46" FOREIGN KEY ("reviewerId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_b77171004af120c3775c45a2e18" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_c357057587a1c2afae453515bf6" FOREIGN KEY ("bookingId") REFERENCES "bookings"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_28306518087b40a95df05a43624" FOREIGN KEY ("guestId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_0172b36e4e054d6ebb819d58efb" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "rooms" ADD CONSTRAINT "FK_6c939085068c5539bad393be6b9" FOREIGN KEY ("hostId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "wishlists" ADD CONSTRAINT "FK_4f3c30555daa6ab0b70a1db772c" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "wishlists" ADD CONSTRAINT "FK_5e1ee348bc6dd6ddad3fbe1aac1" FOREIGN KEY ("roomId") REFERENCES "rooms"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "wishlists" DROP CONSTRAINT "FK_5e1ee348bc6dd6ddad3fbe1aac1"`);
        await queryRunner.query(`ALTER TABLE "wishlists" DROP CONSTRAINT "FK_4f3c30555daa6ab0b70a1db772c"`);
        await queryRunner.query(`ALTER TABLE "rooms" DROP CONSTRAINT "FK_6c939085068c5539bad393be6b9"`);
        await queryRunner.query(`ALTER TABLE "bookings" DROP CONSTRAINT "FK_0172b36e4e054d6ebb819d58efb"`);
        await queryRunner.query(`ALTER TABLE "bookings" DROP CONSTRAINT "FK_28306518087b40a95df05a43624"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_c357057587a1c2afae453515bf6"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_b77171004af120c3775c45a2e18"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_f9238c3e3739dc40322f577fc46"`);
        await queryRunner.query(`DROP TABLE "wishlists"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ad0cd3dbea5f0b475acdc71dd6"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4d2c9b3f197d19741071722b3e"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_e0978bc1692ab0a81b838a43e1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_6c939085068c5539bad393be6b"`);
        await queryRunner.query(`DROP TABLE "rooms"`);
        await queryRunner.query(`DROP TYPE "public"."rooms_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."rooms_roomtype_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_28306518087b40a95df05a4362"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0172b36e4e054d6ebb819d58ef"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_48b267d894e32a25ebde4b207a"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_04333729da5c60f7609b5fd50a"`);
        await queryRunner.query(`DROP TABLE "bookings"`);
        await queryRunner.query(`DROP TYPE "public"."bookings_cancellationpolicy_enum"`);
        await queryRunner.query(`DROP TYPE "public"."bookings_paymentstatus_enum"`);
        await queryRunner.query(`DROP TYPE "public"."bookings_status_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_97672ac88f789774dd47f7c8be"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_authprovider_enum"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b77171004af120c3775c45a2e1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f9238c3e3739dc40322f577fc4"`);
        await queryRunner.query(`DROP TABLE "reviews"`);
    }

}
