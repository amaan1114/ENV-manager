ALTER TABLE "machine_identity_permissions" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "machine_identity_permissions" CASCADE;--> statement-breakpoint
ALTER TABLE "machine_identities" ADD COLUMN "environment_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "machine_identities" ADD CONSTRAINT "machine_identities_environment_id_environments_id_fk" FOREIGN KEY ("environment_id") REFERENCES "public"."environments"("id") ON DELETE cascade ON UPDATE no action;