-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.4.3 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for wlckrs
CREATE DATABASE IF NOT EXISTS `wlckrs` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `wlckrs`;

-- Dumping structure for table wlckrs.cache
CREATE TABLE IF NOT EXISTS `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.cache: ~2 rows (approximately)
INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
	('laravel-cache-ahmad123|127.0.0.1', 'i:2;', 1767975645),
	('laravel-cache-ahmad123|127.0.0.1:timer', 'i:1767975645;', 1767975645);

-- Dumping structure for table wlckrs.cache_locks
CREATE TABLE IF NOT EXISTS `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.cache_locks: ~0 rows (approximately)

-- Dumping structure for table wlckrs.failed_jobs
CREATE TABLE IF NOT EXISTS `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.failed_jobs: ~0 rows (approximately)

-- Dumping structure for table wlckrs.jobs
CREATE TABLE IF NOT EXISTS `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.jobs: ~0 rows (approximately)

-- Dumping structure for table wlckrs.job_batches
CREATE TABLE IF NOT EXISTS `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.job_batches: ~0 rows (approximately)

-- Dumping structure for table wlckrs.migrations
CREATE TABLE IF NOT EXISTS `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.migrations: ~0 rows (approximately)
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
	(1, '0001_01_01_000000_create_users_table', 1),
	(2, '0001_01_01_000001_create_cache_table', 1),
	(3, '0001_01_01_000002_create_jobs_table', 1),
	(4, '2026_01_07_032136_create_krs_system_tables', 1);

-- Dumping structure for table wlckrs.password_reset_tokens
CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.password_reset_tokens: ~0 rows (approximately)

-- Dumping structure for table wlckrs.selections
CREATE TABLE IF NOT EXISTS `selections` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `subject_id` bigint unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `selections_user_id_foreign` (`user_id`),
  KEY `selections_subject_id_foreign` (`subject_id`),
  CONSTRAINT `selections_subject_id_foreign` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`) ON DELETE CASCADE,
  CONSTRAINT `selections_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=128 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.selections: ~38 rows (approximately)
INSERT INTO `selections` (`id`, `user_id`, `subject_id`, `created_at`, `updated_at`) VALUES
	(56, 6, 45, NULL, NULL),
	(57, 6, 46, NULL, NULL),
	(58, 6, 47, NULL, NULL),
	(59, 6, 48, NULL, NULL),
	(60, 6, 49, NULL, NULL),
	(61, 6, 50, NULL, NULL),
	(62, 6, 51, NULL, NULL),
	(63, 6, 52, NULL, NULL),
	(64, 7, 53, NULL, NULL),
	(65, 7, 54, NULL, NULL),
	(66, 7, 55, NULL, NULL),
	(67, 7, 56, NULL, NULL),
	(68, 7, 57, NULL, NULL),
	(69, 7, 58, NULL, NULL),
	(70, 7, 59, NULL, NULL),
	(71, 7, 60, NULL, NULL),
	(72, 7, 65, NULL, NULL),
	(102, 8, 43, NULL, NULL),
	(103, 8, 44, NULL, NULL),
	(104, 8, 54, NULL, NULL),
	(105, 9, 13, NULL, NULL),
	(106, 9, 14, NULL, NULL),
	(107, 9, 15, NULL, NULL),
	(108, 9, 16, NULL, NULL),
	(109, 9, 17, NULL, NULL),
	(110, 9, 18, NULL, NULL),
	(111, 9, 19, NULL, NULL),
	(112, 9, 20, NULL, NULL),
	(113, 9, 21, NULL, NULL),
	(114, 9, 22, NULL, NULL),
	(115, 9, 23, NULL, NULL),
	(116, 9, 24, NULL, NULL),
	(119, 10, 27, NULL, NULL),
	(120, 10, 28, NULL, NULL),
	(122, 10, 30, NULL, NULL),
	(123, 10, 31, NULL, NULL),
	(125, 10, 33, NULL, NULL),
	(127, 10, 51, NULL, NULL);

-- Dumping structure for table wlckrs.sessions
CREATE TABLE IF NOT EXISTS `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.sessions: ~4 rows (approximately)
INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
	('BfEtjCjPGVcRfQ1uEKR569UFxQXfQj2tMIqD6Ti1', 10, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiMmhaMXd1ektCZzZUZmg1T3JvcEpUcjM0VGJFUHh3WFRJdDhGNFdaRyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJuZXciO2E6MDp7fXM6Mzoib2xkIjthOjA6e319czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTA7fQ==', 1780293946),
	('DBkO9AYdDlzfTxgMAS3FJxrDILdZxixW4sFEq2if', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Code/1.121.0 Chrome/142.0.7444.265 Electron/39.8.8 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiUnRJUjFrTTdwV2Rxc2NlbUlReTRwYW1ZaHpWRFdPYVIxZm00bHJDeiI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7czo3OiJ3ZWxjb21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1780293723),
	('gY98iE6auv5slEvm0LSz9BaY1qNfKszH0t81TuzU', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiTTlRTmlqanRCOFNLbnBHU1BFU1FBYW44c29hZVhtUmNCWHdHYjJVRiI7czozOiJ1cmwiO2E6MTp7czo4OiJpbnRlbmRlZCI7czozMToiaHR0cDovLzEyNy4wLjAuMTo4MDAwL2Rhc2hib2FyZCI7fXM6OToiX3ByZXZpb3VzIjthOjI6e3M6MzoidXJsIjtzOjI3OiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvbG9naW4iO3M6NToicm91dGUiO3M6NToibG9naW4iO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19', 1780336822),
	('q9e5jV6l23NU6lgNtp7XllKulRdox5DpCCxj4up9', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Code/1.121.0 Chrome/142.0.7444.265 Electron/39.8.8 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoieEpJZDNFS0FUMnFoYkl2NGlJam1DUUVXVUQxaDZwMXlBN3I1S2pGSiI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7czo3OiJ3ZWxjb21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1780336828),
	('tM1knvmXovDwi2bZwL8kdrjEi4218wdgWLYGHAUh', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiYk5MUlZKYTNNczNEbFdVc1dxdHdha3JUQW5jOFdSbm5MazEzZG5nUiI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7czo3OiJ3ZWxjb21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1780287872);

-- Dumping structure for table wlckrs.subjects
CREATE TABLE IF NOT EXISTS `subjects` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `day` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `time` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `room` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `semester` int NOT NULL,
  `sks` int NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.subjects: ~65 rows (approximately)
INSERT INTO `subjects` (`id`, `name`, `day`, `time`, `room`, `semester`, `sks`, `created_at`, `updated_at`) VALUES
	(1, 'Teori Algoritma & Pemrograman', 'Rabu', '08:00 - 10:00', 'Ruangan 601', 1, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(2, 'Prak. Algoritma & Pemrograman', 'Rabu', '10:30 - 12:30', 'Lab 605', 1, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(3, 'Teori Pengantar IT', 'Rabu', '08:00 - 10:00', 'Lab 605', 1, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(4, 'Prak. Pengantar IT', 'Jumat', '10:30 - 12:30', 'Lab 608', 1, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(5, 'Teori Matematika Diskrit', 'Senin', '08:00 - 10:00', 'Ruangan 705', 1, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(6, 'Prak. Matematika Diskrit', 'Kamis', '10:30 - 12:30', 'Lab 607', 1, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(7, 'Teori Sistem Digital', 'Jumat', '08:00 - 10:00', 'Ruangan 602', 1, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(8, 'Prak. Sistem Digital', 'Senin', '10:30 - 12:30', 'Lab 606', 1, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(9, 'Teori B. Inggris IT', 'Selasa', '08:00 - 10:00', 'Ruangan 701', 1, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(10, 'Prak. B. Inggris IT', 'Kamis', '10:30 - 12:30', 'Lab 605', 1, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(11, 'Teori Pendidikan Agama', 'Jumat', '08:00 - 10:00', 'Ruangan 705', 1, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(12, 'Prak. Pendidikan Agama', 'Kamis', '10:30 - 12:30', 'Lab 607', 1, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(13, 'Teori Struktur Data', 'Kamis', '08:00 - 10:00', 'Ruangan 601', 2, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(14, 'Prak. Struktur Data', 'Jumat', '10:30 - 12:30', 'Lab 608', 2, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(15, 'Teori Arsitektur Komputer', 'Rabu', '08:00 - 10:00', 'Lab 605', 2, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(16, 'Prak. Arsitektur Komputer', 'Senin', '10:30 - 12:30', 'Lab 606', 2, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(17, 'Teori Kalkulus', 'Jumat', '08:00 - 10:00', 'Lab 608', 2, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(18, 'Prak. Kalkulus', 'Rabu', '10:30 - 12:30', 'Lab 607', 2, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(19, 'Teori Sistem Operasi', 'Rabu', '08:00 - 10:00', 'Ruangan 602', 2, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(20, 'Prak. Sistem Operasi', 'Selasa', '10:30 - 12:30', 'Lab 605', 2, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(21, 'Teori Basis Data', 'Jumat', '08:00 - 10:00', 'Ruangan 602', 2, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(22, 'Prak. Basis Data', 'Selasa', '10:30 - 12:30', 'Lab 605', 2, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(23, 'Teori Pancasila', 'Selasa', '08:00 - 10:00', 'Ruangan 705', 2, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(24, 'Prak. Pancasila', 'Selasa', '10:30 - 12:30', 'Lab 606', 2, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(25, 'Teori Pemrograman Berorientasi Objek', 'Selasa', '08:00 - 10:00', 'Ruangan 602', 3, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(26, 'Prak. Pemrograman Berorientasi Objek', 'Kamis', '10:30 - 12:30', 'Lab 607', 3, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(27, 'Teori Jaringan Komputer', 'Selasa', '08:00 - 10:00', 'Lab 608', 3, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(28, 'Prak. Jaringan Komputer', 'Kamis', '10:30 - 12:30', 'Lab 605', 3, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(29, 'Teori Analisis Algoritma', 'Kamis', '08:00 - 10:00', 'Lab 605', 3, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(30, 'Prak. Analisis Algoritma', 'Senin', '10:30 - 12:30', 'Lab 606', 3, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(31, 'Teori Statistika', 'Selasa', '08:00 - 10:00', 'Ruangan 705', 3, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(32, 'Prak. Statistika', 'Senin', '10:30 - 12:30', 'Lab 605', 3, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(33, 'Teori Rekayasa Perangkat Lunak', 'Jumat', '08:00 - 10:00', 'Ruangan 601', 3, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(34, 'Prak. Rekayasa Perangkat Lunak', 'Selasa', '10:30 - 12:30', 'Lab 605', 3, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(35, 'Teori Pemrograman Web', 'Kamis', '08:00 - 10:00', 'Ruangan 705', 4, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(36, 'Prak. Pemrograman Web', 'Jumat', '10:30 - 12:30', 'Lab 608', 4, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(37, 'Teori Sistem Terdistribusi', 'Selasa', '08:00 - 10:00', 'Lab 605', 4, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(38, 'Prak. Sistem Terdistribusi', 'Senin', '10:30 - 12:30', 'Lab 606', 4, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(39, 'Teori Keamanan Informasi', 'Jumat', '08:00 - 10:00', 'Ruangan 701', 4, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(40, 'Prak. Keamanan Informasi', 'Kamis', '10:30 - 12:30', 'Lab 605', 4, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(41, 'Teori Interaksi Manusia & Komputer', 'Rabu', '08:00 - 10:00', 'Lab 605', 4, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(42, 'Prak. Interaksi Manusia & Komputer', 'Rabu', '10:30 - 12:30', 'Lab 607', 4, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(43, 'Teori Grafika Komputer', 'Kamis', '08:00 - 10:00', 'Ruangan 701', 4, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(44, 'Prak. Grafika Komputer', 'Jumat', '10:30 - 12:30', 'Lab 608', 4, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(45, 'Teori Kecerdasan Buatan', 'Senin', '08:00 - 10:00', 'Lab 608', 5, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(46, 'Prak. Kecerdasan Buatan', 'Rabu', '10:30 - 12:30', 'Lab 607', 5, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(47, 'Teori Mobile Development', 'Selasa', '08:00 - 10:00', 'Lab 608', 5, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(48, 'Prak. Mobile Development', 'Kamis', '10:30 - 12:30', 'Lab 608', 5, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(49, 'Teori Cloud Computing', 'Jumat', '08:00 - 10:00', 'Ruangan 602', 5, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(50, 'Prak. Cloud Computing', 'Senin', '10:30 - 12:30', 'Lab 605', 5, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(51, 'Teori Data Mining', 'Rabu', '08:00 - 10:00', 'Ruangan 602', 5, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(52, 'Prak. Data Mining', 'Kamis', '10:30 - 12:30', 'Lab 606', 5, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(53, 'Teori Internet of Things', 'Kamis', '08:00 - 10:00', 'Ruangan 601', 6, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(54, 'Prak. Internet of Things', 'Selasa', '10:30 - 12:30', 'Lab 608', 6, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(55, 'Teori Machine Learning', 'Rabu', '08:00 - 10:00', 'Lab 608', 6, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(56, 'Prak. Machine Learning', 'Rabu', '10:30 - 12:30', 'Lab 608', 6, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(57, 'Teori Etika Profesi', 'Jumat', '08:00 - 10:00', 'Ruangan 602', 6, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(58, 'Prak. Etika Profesi', 'Senin', '10:30 - 12:30', 'Lab 608', 6, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(59, 'Teori E-Business', 'Rabu', '08:00 - 10:00', 'Ruangan 701', 6, 2, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(60, 'Prak. E-Business', 'Kamis', '10:30 - 12:30', 'Lab 607', 6, 1, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(61, 'Teori Metodologi Penelitian', 'Senin', '08:00 - 10:00', 'Ruangan 601', 7, 4, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(62, 'Teori Technopreneurship', 'Rabu', '08:00 - 10:00', 'Ruangan 601', 7, 4, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(63, 'Teori Kapita Selekta', 'Selasa', '08:00 - 10:00', 'Ruangan 701', 7, 4, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(64, 'Teori Skripsi / Tugas Akhir', 'Kamis', '08:00 - 10:00', 'Ruangan 701', 8, 4, '2026-01-09 06:33:15', '2026-01-09 06:33:15'),
	(65, 'Teori Magang / Internship', 'Senin', '08:00 - 10:00', 'Lab 605', 8, 4, '2026-01-09 06:33:15', '2026-01-09 06:33:15');

-- Dumping structure for table wlckrs.users
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'student',
  `nim` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `semester` int NOT NULL DEFAULT '1',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`),
  UNIQUE KEY `users_nim_unique` (`nim`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table wlckrs.users: ~4 rows (approximately)
INSERT INTO `users` (`id`, `name`, `username`, `password`, `role`, `nim`, `semester`, `remember_token`, `created_at`, `updated_at`) VALUES
	(6, 'upan', 'upan123', '$2y$12$94kgqR9oh7sI9NT/DUbaPebSyVk8OlUr8kIgFouLep0oBSp8koIhC', 'student', 'upan123', 5, NULL, '2026-01-27 22:12:57', '2026-01-27 22:12:57'),
	(7, 'Pakyan Kecil', 'pakyan123', '$2y$12$GmhgH12Durg2OTj6lQAB/ubUiqLbXrKs1xsTYtkGR36fVt60CIMzC', 'student', 'pakyan123', 6, NULL, '2026-04-22 00:01:25', '2026-04-22 00:01:25'),
	(8, 'Zikri Uden', 'jikri123', '$2y$12$NOLu/Rk7b8maKpuyBLr6L.sf4ypRfitne4Qiuz6unD7uSaq1VieFK', 'student', 'jikri123', 4, NULL, '2026-05-31 21:45:39', '2026-05-31 21:45:39'),
	(9, 'Muhammad Anwar Syaddad', 'user123', '$2y$12$2P4GKsIALyyc81gTgi2qsu3TlgRX6mawRwqcCowekQUC4ZssB5r5q', 'student', 'user123', 2, NULL, '2026-05-31 21:52:18', '2026-05-31 21:52:18'),
	(10, 'kontol', 'kontol123', '$2y$12$kVIhSBbTg.TmdJfvUkCXIuR0c7rggyy2rBttQc2CLAMKWvC66Xx4i', 'student', 'kontol123', 3, NULL, '2026-05-31 21:53:29', '2026-05-31 21:53:29');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
