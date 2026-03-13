-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 13, 2026 at 01:22 PM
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
-- Database: `techno_crm`
--

-- --------------------------------------------------------

--
-- Table structure for table `prospects`
--

CREATE TABLE `prospects` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `telephone` varchar(30) DEFAULT NULL,
  `adresse_complete` text DEFAULT NULL,
  `code_postal` varchar(20) DEFAULT NULL,
  `date_installation` date DEFAULT NULL,
  `entreprise_installatrice` varchar(150) DEFAULT NULL,
  `derniere_date_maintenance` date DEFAULT NULL,
  `date_rendez_vous` date DEFAULT NULL,
  `ville` varchar(100) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `date_creation` datetime DEFAULT current_timestamp(),
  `commentaire` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prospects`
--

INSERT INTO `prospects` (`id`, `nom`, `prenom`, `telephone`, `adresse_complete`, `code_postal`, `date_installation`, `entreprise_installatrice`, `derniere_date_maintenance`, `date_rendez_vous`, `ville`, `user_id`, `date_creation`, `commentaire`) VALUES
(1, 'Consult France', 'Saphir', '+21697858183', 'sofabi4', NULL, NULL, NULL, NULL, NULL, NULL, 1, '2026-03-12 14:22:51', 'hj'),
(2, 'Zayetd', 'Hamed', '+21697858183', '5 Bis Avenue de la république', '2033', '2026-03-17', 'None', '2026-03-03', '2026-03-20', 'Mégrine, Tunisia', 1, '2026-03-12 14:41:36', 'Here it is'),
(3, 'Consult France', 'Saphir', '+21697858183', 'sofabi5', NULL, NULL, NULL, NULL, NULL, NULL, 1, '2026-03-13 11:43:15', 'another'),
(4, 'Zayet8', 'Hamed4', '+21697858183', '5 Bis Avenue de la république', '2033', '2026-03-03', 'sd', '2026-03-16', '2026-04-02', 'Mégrine, Tunisia', 1, '2026-03-13 13:16:50', 'no,ne');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `role` enum('User','Admin','Supervisor') NOT NULL DEFAULT 'User',
  `email` varchar(150) NOT NULL,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `activity` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nom`, `prenom`, `role`, `email`, `actif`, `activity`, `created_at`) VALUES
(1, 'Sameh', 'Ben Ghars', 'User', 'sameh@test.com', 1, 'First test user', '2026-03-12 13:34:20'),
(2, 'Zayet6', 'Hamed4', 'Supervisor', 'zayethamed@gmail.com', 1, 'Ne', '2026-03-12 14:23:25');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `prospects`
--
ALTER TABLE `prospects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `prospects`
--
ALTER TABLE `prospects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `prospects`
--
ALTER TABLE `prospects`
  ADD CONSTRAINT `prospects_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
