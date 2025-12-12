-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 12, 2025 at 12:29 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `liklik-price`
--

-- --------------------------------------------------------

--
-- Table structure for table `contact_submissions`
--

CREATE TABLE `contact_submissions` (
  `submission_id` int(11) NOT NULL COMMENT 'Unique identifier for the form submission',
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `message` text NOT NULL,
  `submission_date` timestamp NOT NULL DEFAULT current_timestamp() COMMENT 'Date and time the form was submitted',
  `is_reviewed` tinyint(1) DEFAULT 0 COMMENT 'Flag for administrative tracking'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_submissions`
--

INSERT INTO `contact_submissions` (`submission_id`, `name`, `email`, `message`, `submission_date`, `is_reviewed`) VALUES
(1, 'Marcellaniase Witip', 'marcellancewitip15@gmail.com', 'Are there any Christmas discount', '2025-12-10 16:16:57', 0);

-- --------------------------------------------------------

--
-- Table structure for table `content_pages`
--

CREATE TABLE `content_pages` (
  `page_id` int(11) UNSIGNED NOT NULL,
  `page_key` varchar(50) NOT NULL COMMENT 'e.g., about, contact, privacy',
  `title` varchar(255) NOT NULL,
  `body` text NOT NULL,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `page_content`
--

CREATE TABLE `page_content` (
  `content_id` int(11) NOT NULL COMMENT 'Unique identifier for the content block',
  `page_key` varchar(50) NOT NULL COMMENT 'Unique key (e.g., "home_hero", "about_mission") used by the frontend to fetch content',
  `title` varchar(255) DEFAULT NULL COMMENT 'Main heading or title for the content section',
  `body` text NOT NULL COMMENT 'The main text content (HTML or Markdown allowed)',
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Timestamp for administrative tracking of changes'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `page_content`
--

INSERT INTO `page_content` (`content_id`, `page_key`, `title`, `body`, `last_updated`) VALUES
(1, 'home', 'Home Page', 'Liklik price is a simple price eccommerce website that store price and images of goods.', '2025-12-11 14:05:10'),
(2, 'about', 'Our Mission & History', 'Established in 2025, we are committed to sourcing and delivering the latest technological innovations with competitive pricing and full transparency.', '2025-12-08 04:41:38');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL COMMENT 'Unique identifier for each product',
  `name` varchar(255) NOT NULL COMMENT 'Name of the technology product',
  `price` decimal(10,2) NOT NULL COMMENT 'Price of the product',
  `description` text NOT NULL COMMENT 'Detailed description of the product',
  `image_url` varchar(255) DEFAULT NULL COMMENT 'URL or path to the product image',
  `stock_quantity` int(11) DEFAULT 0 COMMENT 'Current number of units in stock',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT 'Date and time the record was created',
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'Date and time the record was last updated'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`product_id`, `name`, `price`, `description`, `image_url`, `stock_quantity`, `created_at`, `updated_at`) VALUES
(1, 'Roots Rice', 5.70, '500 gram Roots Rice', '/assets/rice.jpg', 2, '2025-12-08 05:23:43', '2025-12-09 22:31:40'),
(2, 'Besta', 6.90, 'Big long tinned fish ', '/assets/prod_6938a0808d2569.10720604.jpg', 0, '2025-12-09 22:19:44', '2025-12-11 03:07:29');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `username`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'admin', 'lpadmin@gmail.com', '$2y$10$U9.Gqeoo7An8qSV4EL92K.Ni8pIJgC6lQdHmtIZMBHogHeyWct/kS', 'admin', '2025-12-08 23:38:06');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `contact_submissions`
--
ALTER TABLE `contact_submissions`
  ADD PRIMARY KEY (`submission_id`);

--
-- Indexes for table `content_pages`
--
ALTER TABLE `content_pages`
  ADD PRIMARY KEY (`page_id`),
  ADD UNIQUE KEY `page_key` (`page_key`);

--
-- Indexes for table `page_content`
--
ALTER TABLE `page_content`
  ADD PRIMARY KEY (`content_id`),
  ADD UNIQUE KEY `page_key` (`page_key`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `contact_submissions`
--
ALTER TABLE `contact_submissions`
  MODIFY `submission_id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Unique identifier for the form submission', AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `content_pages`
--
ALTER TABLE `content_pages`
  MODIFY `page_id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `page_content`
--
ALTER TABLE `page_content`
  MODIFY `content_id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Unique identifier for the content block', AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'Unique identifier for each product', AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
