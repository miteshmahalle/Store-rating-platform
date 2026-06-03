USE store_rating_platform;

-- Password for all sample users: Password@123
INSERT INTO users (name, email, password, address, role) VALUES
('College Project Admin User', 'admin@store.com', '$2a$10$uP6OE3V1PZEowlNTnwaAVOxjgDS70Muvi3u2h0Wl9teL8g678ki4i', 'Admin Block, Main College Road, Pune', 'admin'),
('Normal Student Customer One', 'user@store.com', '$2a$10$uP6OE3V1PZEowlNTnwaAVOxjgDS70Muvi3u2h0Wl9teL8g678ki4i', 'Hostel Road, Near City Library, Pune', 'user'),
('Store Owner Account First', 'owner@store.com', '$2a$10$uP6OE3V1PZEowlNTnwaAVOxjgDS70Muvi3u2h0Wl9teL8g678ki4i', 'Market Area, Shop Lane Number Five, Pune', 'owner'),
('Another Normal Customer User', 'customer2@store.com', '$2a$10$uP6OE3V1PZEowlNTnwaAVOxjgDS70Muvi3u2h0Wl9teL8g678ki4i', 'Civil Lines, Near Bus Stand, Pune', 'user');

INSERT INTO stores (name, email, address, owner_id) VALUES
('Fresh Mart Grocery Store', 'freshmart@store.com', 'Shop 12, Main Market Road, Pune', 3),
('Campus Stationery Store', 'stationery@store.com', 'Opposite Engineering College Gate, Pune', 3),
('Daily Needs Super Store', 'dailyneeds@store.com', 'Ground Floor, City Center, Pune', 3);

INSERT INTO ratings (user_id, store_id, rating) VALUES
(2, 1, 5),
(2, 2, 4),
(4, 1, 3),
(4, 3, 5);
