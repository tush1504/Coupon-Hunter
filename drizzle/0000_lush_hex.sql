CREATE TABLE "alerts" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text NOT NULL,
	"token_expires_at" timestamp,
	"address_id" text NOT NULL,
	"alert_type" text NOT NULL,
	"condition" jsonb NOT NULL,
	"channel" text NOT NULL,
	"channel_target" text NOT NULL,
	"is_active" boolean DEFAULT true,
	"last_fired_at" timestamp,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "shared_deals" (
	"id" text PRIMARY KEY NOT NULL,
	"restaurant_name" text NOT NULL,
	"dish_name" text NOT NULL,
	"menu_price" integer NOT NULL,
	"coupon_code" text,
	"coupon_discount" integer NOT NULL,
	"effective_price" integer NOT NULL,
	"area" text NOT NULL,
	"shared_at" timestamp DEFAULT now(),
	"expires_at" timestamp NOT NULL
);
