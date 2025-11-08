CREATE TABLE `collected_colors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`hexColor` varchar(7) NOT NULL,
	`source` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `collected_colors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `color_palettes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`isPublic` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `color_palettes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `friendships` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`friendId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `friendships_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`gameNickname` varchar(255) NOT NULL,
	`password` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_users_id` PRIMARY KEY(`id`),
	CONSTRAINT `game_users_gameNickname_unique` UNIQUE(`gameNickname`)
);
--> statement-breakpoint
CREATE TABLE `palette_colors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`paletteId` int NOT NULL,
	`hexColor` varchar(7) NOT NULL,
	`colorName` varchar(255),
	`order` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `palette_colors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `shared_palettes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`paletteId` int NOT NULL,
	`sharedWithUserId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `shared_palettes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `texture_colors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`textureId` int NOT NULL,
	`hexColor` varchar(7) NOT NULL,
	`order` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `texture_colors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tutorial_textures` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`filename` varchar(255) NOT NULL,
	`description` text,
	`category` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `tutorial_textures_id` PRIMARY KEY(`id`),
	CONSTRAINT `tutorial_textures_name_unique` UNIQUE(`name`)
);
