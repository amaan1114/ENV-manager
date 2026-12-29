ALTER TABLE "users" ADD COLUMN "kael_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "password_hash";--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_kael_id_unique" UNIQUE("kael_id");