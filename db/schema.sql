-- Every table SkillMatch needs. Works on MySQL 8 and TiDB.
-- Load it with: npm run db:setup

CREATE TABLE IF NOT EXISTS `status` (
  `status_id` INT PRIMARY KEY,
  `status` VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS `role` (
  `role_id` INT PRIMARY KEY,
  `role` VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS `admin` (
  `admin_id` INT PRIMARY KEY AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) DEFAULT NULL,
  `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
  `last_login` DATETIME DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Most of a person's and a company's details arrive one onboarding step at a time, so they start empty.
CREATE TABLE IF NOT EXISTS `user` (
  `user_id` INT PRIMARY KEY AUTO_INCREMENT,
  `first_name` VARCHAR(255) NOT NULL,
  `middle_name` VARCHAR(255) DEFAULT NULL,
  `last_name` VARCHAR(255) NOT NULL,
  `gender` ENUM('male', 'female', 'prefer not to say') DEFAULT NULL,
  `birthdate` DATE DEFAULT NULL,
  `street_name` VARCHAR(255) DEFAULT NULL,
  `house_number` VARCHAR(20) DEFAULT NULL,
  `subdivision` VARCHAR(100) DEFAULT NULL,
  `postal_code` VARCHAR(4) DEFAULT NULL,
  `barangay` VARCHAR(255) DEFAULT NULL,
  `city_municipality` VARCHAR(255) DEFAULT NULL,
  `region` VARCHAR(255) NOT NULL DEFAULT 'NCR',
  `phone_number` VARCHAR(20) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `company` (
  `company_id` CHAR(21) PRIMARY KEY,
  `company_name` VARCHAR(200) NOT NULL,
  `company_email` VARCHAR(255) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `industry` TEXT DEFAULT NULL,
  `city_municipality` VARCHAR(100) DEFAULT NULL,
  `barangay` VARCHAR(100) DEFAULT NULL,
  `telephone_number` VARCHAR(20) DEFAULT NULL,
  `phone_number` VARCHAR(20) DEFAULT NULL,
  `website` VARCHAR(255) DEFAULT NULL,
  `facebook_page` VARCHAR(255) DEFAULT NULL,
  `instagram_page` VARCHAR(255) DEFAULT NULL,
  `twitter_page` VARCHAR(255) DEFAULT NULL,
  `date_founded` DATE DEFAULT NULL,
  `mou_path` VARCHAR(255) DEFAULT NULL,
  `loi_path` VARCHAR(255) DEFAULT NULL,
  `cp_path` VARCHAR(255) DEFAULT NULL,
  `business_permit_path` VARCHAR(255) DEFAULT NULL,
  `mayor_permit_path` VARCHAR(255) DEFAULT NULL,
  `dti_permit_path` VARCHAR(255) DEFAULT NULL,
  `bir_cert_of_registration_path` VARCHAR(255) DEFAULT NULL,
  `company_image` VARCHAR(500) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY `company_name` (`company_name`)
);

CREATE TABLE IF NOT EXISTS `account` (
  `account_id` INT PRIMARY KEY AUTO_INCREMENT,
  `user_id` INT DEFAULT NULL,
  `company_id` CHAR(21) DEFAULT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `provider` ENUM('google-applicant', 'google-company') NOT NULL,
  `provider_id` VARCHAR(255) DEFAULT NULL,
  `password_hash` VARCHAR(255) DEFAULT NULL,
  `status_id` INT NOT NULL,
  `role_id` INT NOT NULL,
  `rejected_reason` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY `account_role_status` (`role_id`, `status_id`, `created_at`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE,
  FOREIGN KEY (`status_id`) REFERENCES `status` (`status_id`),
  FOREIGN KEY (`role_id`) REFERENCES `role` (`role_id`)
);

CREATE TABLE IF NOT EXISTS `onboarding` (
  `onboarding_id` INT PRIMARY KEY AUTO_INCREMENT,
  `user_id` INT DEFAULT NULL UNIQUE,
  `company_id` CHAR(21) DEFAULT NULL UNIQUE,
  `email` VARCHAR(255) DEFAULT NULL,
  `step` INT NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `applicant_profile` (
  `applicant_id` INT PRIMARY KEY AUTO_INCREMENT,
  `user_id` INT NOT NULL UNIQUE,
  `student_number` VARCHAR(20) DEFAULT NULL,
  `college` VARCHAR(255) DEFAULT NULL,
  `course` VARCHAR(255) DEFAULT NULL,
  `year_level` VARCHAR(20) DEFAULT NULL,
  `expected_graduation_year` VARCHAR(4) DEFAULT NULL,
  `skills` TEXT DEFAULT NULL,
  `resume_path` VARCHAR(255) DEFAULT NULL,
  `applicant_image_path` VARCHAR(500) DEFAULT NULL,
  `visibility` ENUM('public', 'private') NOT NULL DEFAULT 'private',
  `required_hours` INT DEFAULT NULL,
  `preferred_schedule` VARCHAR(100) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE
);

-- The school's list of students. Only an email on it can sign up as an applicant.
CREATE TABLE IF NOT EXISTS `qcu_db` (
  `student_number` VARCHAR(20) PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `first_name` VARCHAR(255) NOT NULL,
  `middle_name` VARCHAR(255) DEFAULT NULL,
  `last_name` VARCHAR(255) NOT NULL,
  `course` VARCHAR(255) DEFAULT NULL,
  `college` VARCHAR(255) DEFAULT NULL,
  `address` VARCHAR(255) DEFAULT NULL,
  `gender` ENUM('male', 'female', 'prefer not to say') DEFAULT NULL,
  `birthdate` DATE DEFAULT NULL,
  `phone_number` VARCHAR(20) DEFAULT NULL,
  `expected_graduation_year` INT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `skill` (
  `skill_id` INT PRIMARY KEY AUTO_INCREMENT,
  `skill_name` VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS `soft_skill` (
  `skill_id` INT PRIMARY KEY AUTO_INCREMENT,
  `skill_name` VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS `job_posts` (
  `job_post_id` CHAR(21) PRIMARY KEY,
  `company_id` CHAR(21) NOT NULL,
  `job_post_status_id` INT NOT NULL,
  `job_title` VARCHAR(255) NOT NULL,
  `work_arrangement` ENUM('On-site', 'Hybrid', 'Remote') NOT NULL,
  `job_categories` VARCHAR(500) DEFAULT NULL,
  `job_overview` TEXT NOT NULL,
  `available_positions` SMALLINT NOT NULL,
  `courses_required` TEXT NOT NULL,
  `job_responsibilities` TEXT NOT NULL,
  `technical_skills` TEXT NOT NULL,
  `soft_skills` TEXT DEFAULT NULL,
  `preferred_qualifications` TEXT DEFAULT NULL,
  `is_paid` BOOLEAN DEFAULT FALSE,
  `allowance_description` VARCHAR(255) DEFAULT NULL,
  `street_name` VARCHAR(100) NOT NULL,
  `city_municipality` VARCHAR(255) NOT NULL,
  `barangay` VARCHAR(255) NOT NULL,
  `postal_code` CHAR(4) NOT NULL,
  `rejected_reason` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY `job_posts_status_created` (`job_post_status_id`, `created_at`),
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE,
  FOREIGN KEY (`job_post_status_id`) REFERENCES `status` (`status_id`)
);

CREATE TABLE IF NOT EXISTS `applications` (
  `application_id` VARCHAR(36) PRIMARY KEY,
  `user_id` INT NOT NULL,
  `job_post_id` CHAR(21) NOT NULL,
  `application_status_id` INT NOT NULL DEFAULT 8,
  `company_status_id` INT NOT NULL DEFAULT 8,
  `required_hours` INT DEFAULT NULL,
  `preferred_schedule` VARCHAR(100) DEFAULT NULL,
  `applied_date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_update` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `interview_date` DATETIME DEFAULT NULL,
  `interview_type` ENUM('virtual', 'in-person') DEFAULT NULL,
  `interview_link` VARCHAR(500) DEFAULT NULL,
  `interview_code` VARCHAR(100) DEFAULT NULL,
  `interview_notes` TEXT DEFAULT NULL,
  `selected_date` DATETIME DEFAULT NULL,
  `offer_deadline` DATETIME DEFAULT NULL,
  `offer_response_date` DATETIME DEFAULT NULL,
  `resume_path` VARCHAR(500) DEFAULT NULL,
  `rejection_reason` TEXT DEFAULT NULL,
  `company_notes` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `one_application_per_job` (`user_id`, `job_post_id`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`job_post_id`) REFERENCES `job_posts` (`job_post_id`) ON DELETE CASCADE,
  FOREIGN KEY (`application_status_id`) REFERENCES `status` (`status_id`),
  FOREIGN KEY (`company_status_id`) REFERENCES `status` (`status_id`)
);

CREATE TABLE IF NOT EXISTS `company_posts` (
  `post_id` VARCHAR(36) PRIMARY KEY,
  `company_id` CHAR(21) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `content` TEXT NOT NULL,
  `cover_image` VARCHAR(500) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY `company_posts_created` (`created_at`),
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `company_post_reactions` (
  `reaction_id` INT PRIMARY KEY AUTO_INCREMENT,
  `post_id` VARCHAR(36) NOT NULL,
  `user_id` INT DEFAULT NULL,
  `company_id` CHAR(21) DEFAULT NULL,
  `reaction_type` ENUM('like', 'insightful', 'supportive', 'exciting', 'interested', 'curious') NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `one_reaction_per_user` (`post_id`, `user_id`),
  UNIQUE KEY `one_reaction_per_company` (`post_id`, `company_id`),
  FOREIGN KEY (`post_id`) REFERENCES `company_posts` (`post_id`) ON DELETE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `saved_jobs` (
  `saved_id` VARCHAR(36) PRIMARY KEY,
  `user_id` INT NOT NULL,
  `job_post_id` CHAR(21) NOT NULL,
  `saved_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `saved_once` (`user_id`, `job_post_id`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`job_post_id`) REFERENCES `job_posts` (`job_post_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `saved_companies` (
  `saved_id` VARCHAR(36) PRIMARY KEY,
  `user_id` INT NOT NULL,
  `company_id` CHAR(21) NOT NULL,
  `saved_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `saved_once` (`user_id`, `company_id`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `saved_posts` (
  `saved_id` VARCHAR(36) PRIMARY KEY,
  `user_id` INT NOT NULL,
  `post_id` VARCHAR(36) NOT NULL,
  `saved_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `saved_once` (`user_id`, `post_id`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`post_id`) REFERENCES `company_posts` (`post_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `notifications` (
  `notification_id` VARCHAR(36) PRIMARY KEY,
  `user_id` INT DEFAULT NULL,
  `company_id` CHAR(21) DEFAULT NULL,
  `type` ENUM('application_status_update', 'interview_scheduled', 'offer_sent', 'offer_response', 'application_received', 'system') NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` BOOLEAN NOT NULL DEFAULT FALSE,
  `read_at` DATETIME DEFAULT NULL,
  `application_id` VARCHAR(36) DEFAULT NULL,
  `job_post_id` CHAR(21) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY `notifications_user` (`user_id`, `is_read`, `created_at`),
  KEY `notifications_company` (`company_id`, `is_read`, `created_at`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE,
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE CASCADE,
  FOREIGN KEY (`application_id`) REFERENCES `applications` (`application_id`) ON DELETE CASCADE,
  FOREIGN KEY (`job_post_id`) REFERENCES `job_posts` (`job_post_id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `contact_messages` (
  `message_id` VARCHAR(36) PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone_number` VARCHAR(20) DEFAULT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `user_type` ENUM('applicant', 'company', 'guest') NOT NULL DEFAULT 'guest',
  `user_id` INT DEFAULT NULL,
  `company_id` CHAR(21) DEFAULT NULL,
  `status` ENUM('unread', 'read', 'replied', 'resolved', 'archived') NOT NULL DEFAULT 'unread',
  `admin_notes` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY `contact_messages_status` (`status`, `created_at`),
  FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE SET NULL,
  FOREIGN KEY (`company_id`) REFERENCES `company` (`company_id`) ON DELETE SET NULL
);

-- Uploaded files. The live site has no disk of its own, so they are kept here (up to 4 MB each).
CREATE TABLE IF NOT EXISTS `uploaded_file` (
  `path` VARCHAR(255) PRIMARY KEY,
  `owner` VARCHAR(40) NOT NULL,
  `content_type` VARCHAR(100) NOT NULL,
  `data` MEDIUMBLOB NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
