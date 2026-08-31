ALTER TABLE `apps` DROP FOREIGN KEY `apps_project_id_projects_id_fk`;
--> statement-breakpoint
ALTER TABLE `bug_reports` DROP FOREIGN KEY `bug_reports_app_id_apps_id_fk`;
--> statement-breakpoint
ALTER TABLE `bug_reports` DROP FOREIGN KEY `bug_reports_project_id_projects_id_fk`;
--> statement-breakpoint
ALTER TABLE `feedbacks` DROP FOREIGN KEY `feedbacks_app_id_apps_id_fk`;
--> statement-breakpoint
ALTER TABLE `feedbacks` DROP FOREIGN KEY `feedbacks_project_id_projects_id_fk`;
--> statement-breakpoint
ALTER TABLE `versions` DROP FOREIGN KEY `versions_project_id_projects_id_fk`;
--> statement-breakpoint
ALTER TABLE `apps` ADD `update_type` varchar(50);--> statement-breakpoint
ALTER TABLE `apps` ADD CONSTRAINT `apps_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `bug_reports` ADD CONSTRAINT `bug_reports_app_id_apps_id_fk` FOREIGN KEY (`app_id`) REFERENCES `apps`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `bug_reports` ADD CONSTRAINT `bug_reports_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `feedbacks` ADD CONSTRAINT `feedbacks_app_id_apps_id_fk` FOREIGN KEY (`app_id`) REFERENCES `apps`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `feedbacks` ADD CONSTRAINT `feedbacks_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `versions` ADD CONSTRAINT `versions_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE set null ON UPDATE no action;