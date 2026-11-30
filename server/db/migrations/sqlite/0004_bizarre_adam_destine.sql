PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_issues` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'open' NOT NULL,
	`userId` integer NOT NULL,
	`createdAt` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updatedAt` integer,
	FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "issues_title_length_check" CHECK(length("__new_issues"."title") BETWEEN 1 AND 120),
	CONSTRAINT "issues_description_length_check" CHECK(length("__new_issues"."description") <= 10000)
);
--> statement-breakpoint
INSERT INTO `__new_issues`("id", "title", "description", "status", "userId", "createdAt", "updatedAt") SELECT "id", "title", "description", "status", "userId", "createdAt", "updatedAt" FROM `issues`;--> statement-breakpoint
DROP TABLE `issues`;--> statement-breakpoint
ALTER TABLE `__new_issues` RENAME TO `issues`;--> statement-breakpoint
PRAGMA foreign_keys=ON;