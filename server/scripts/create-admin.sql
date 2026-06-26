-- Run this in PostgreSQL after deployment
INSERT INTO admins (id, email, password, created_at, updated_at)
VALUES (gen_random_uuid(), 'admin@sovannary.com', '\$2a\$10$N9qo8uLOickgx2ZMRZoMy...', NOW(), NOW());
