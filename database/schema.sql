-- Smart QR-Based Restaurant Ordering & Management System
-- MySQL 8.0+ Relational Database Schema

CREATE DATABASE IF NOT EXISTS smart_qr_restaurant
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smart_qr_restaurant;

-- 1. Restaurants
CREATE TABLE IF NOT EXISTS restaurants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  tagline VARCHAR(255) DEFAULT NULL,
  address VARCHAR(255) DEFAULT NULL,
  phone VARCHAR(30) DEFAULT NULL,
  email VARCHAR(150) DEFAULT NULL,
  tax_rate DECIMAL(5, 4) NOT NULL DEFAULT 0.0500,
  currency VARCHAR(10) NOT NULL DEFAULT 'INR',
  logo_url VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Users (Admin, Kitchen Staff, Waiter, Customer)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'kitchen', 'waiter', 'customer') NOT NULL DEFAULT 'customer',
  phone VARCHAR(30) DEFAULT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Tables
CREATE TABLE IF NOT EXISTS tables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  table_number VARCHAR(20) NOT NULL,
  capacity INT NOT NULL DEFAULT 4,
  zone VARCHAR(80) NOT NULL DEFAULT 'Main Dining',
  status ENUM('available', 'occupied', 'reserved', 'cleaning') NOT NULL DEFAULT 'available',
  assigned_waiter_id INT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_restaurant_table (restaurant_id, table_number),
  CONSTRAINT fk_tables_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_tables_waiter
    FOREIGN KEY (assigned_waiter_id) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

-- 4. QR Codes (1-to-1 / versioned per table)
CREATE TABLE IF NOT EXISTS qr_codes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  table_id INT NOT NULL,
  token VARCHAR(120) NOT NULL UNIQUE,
  qr_url VARCHAR(500) NOT NULL,
  qr_image_data LONGTEXT NOT NULL,
  scans_count INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_qrcodes_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_qrcodes_table
    FOREIGN KEY (table_id) REFERENCES tables(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Food Categories
CREATE TABLE IF NOT EXISTS food_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  name VARCHAR(100) NOT NULL,
  description VARCHAR(255) DEFAULT NULL,
  icon VARCHAR(50) DEFAULT 'Utensils',
  display_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_restaurant_category (restaurant_id, name),
  CONSTRAINT fk_categories_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Food Items
CREATE TABLE IF NOT EXISTS food_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  category_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500) DEFAULT NULL,
  prep_time_mins INT NOT NULL DEFAULT 15,
  is_veg TINYINT(1) NOT NULL DEFAULT 0,
  is_spicy TINYINT(1) NOT NULL DEFAULT 0,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  rating DECIMAL(3, 2) NOT NULL DEFAULT 4.80,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_food_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_food_category
    FOREIGN KEY (category_id) REFERENCES food_categories(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Orders
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  table_id INT NOT NULL,
  customer_id INT DEFAULT NULL,
  waiter_id INT DEFAULT NULL,
  customer_name VARCHAR(120) DEFAULT 'Guest Diner',
  order_number VARCHAR(40) NOT NULL UNIQUE,
  status ENUM('pending', 'received', 'preparing', 'ready', 'completed', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending',
  subtotal DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  tax_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  special_notes TEXT,
  rejection_reason VARCHAR(255) DEFAULT NULL,
  payment_status ENUM('pending', 'paid', 'failed', 'refunded') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_orders_table
    FOREIGN KEY (table_id) REFERENCES tables(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_orders_customer
    FOREIGN KEY (customer_id) REFERENCES users(id)
    ON DELETE SET NULL,
  CONSTRAINT fk_orders_waiter
    FOREIGN KEY (waiter_id) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

-- 8. Order Items
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  food_item_id INT NOT NULL,
  item_name VARCHAR(150) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  notes VARCHAR(255) DEFAULT NULL,
  CONSTRAINT fk_order_items_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_order_items_food
    FOREIGN KEY (food_item_id) REFERENCES food_items(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 9. Payments
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  restaurant_id INT NOT NULL DEFAULT 1,
  payment_method ENUM('cash', 'upi', 'card', 'online') NOT NULL DEFAULT 'upi',
  payment_gateway VARCHAR(80) NOT NULL DEFAULT 'SmartPay Test Gateway',
  transaction_id VARCHAR(120) NOT NULL UNIQUE,
  receipt_number VARCHAR(60) NOT NULL UNIQUE,
  amount DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'paid', 'failed', 'refunded') NOT NULL DEFAULT 'pending',
  paid_at TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_payments_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- 10. Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL DEFAULT 1,
  order_id INT DEFAULT NULL,
  customer_id INT DEFAULT NULL,
  customer_name VARCHAR(120) NOT NULL,
  rating TINYINT NOT NULL,
  food_rating TINYINT DEFAULT 5,
  service_rating TINYINT DEFAULT 5,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_reviews_rating CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT fk_reviews_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_reviews_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE SET NULL,
  CONSTRAINT fk_reviews_customer
    FOREIGN KEY (customer_id) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_food_category ON food_items(category_id);
CREATE INDEX idx_qr_token ON qr_codes(token);
