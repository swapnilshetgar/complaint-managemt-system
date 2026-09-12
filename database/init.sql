-- Initialize database extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Verify pgvector is operational
DO $$
BEGIN
    RAISE NOTICE 'SCMS Database initialized with uuid-ossp and pgvector extensions';
END $$;
