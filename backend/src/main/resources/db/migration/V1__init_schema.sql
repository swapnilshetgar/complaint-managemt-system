-- V1__init_schema.sql
-- Baseline initial schema setup
CREATE TABLE IF NOT EXISTS system_metadata (
    key VARCHAR(100) PRIMARY KEY,
    value VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO system_metadata (key, value)
VALUES ('SYSTEM_INITIALIZED', 'true')
ON CONFLICT (key) DO NOTHING;
