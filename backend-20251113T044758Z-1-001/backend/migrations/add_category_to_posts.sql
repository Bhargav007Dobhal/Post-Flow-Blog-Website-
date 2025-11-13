-- Migration: Add category column to posts table
-- Run this SQL script to add categorization support

USE blog_db;

-- Add category column to posts table
ALTER TABLE posts 
ADD COLUMN category VARCHAR(50) DEFAULT 'General' AFTER content;

-- Create index for faster category filtering
CREATE INDEX idx_category ON posts(category);

-- Update existing posts to have a default category
UPDATE posts SET category = 'General' WHERE category IS NULL;

