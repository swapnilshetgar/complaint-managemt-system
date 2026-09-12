-- V2__auth_and_rbac.sql
-- Role-Based Access Control and Authentication Schema

-- 1. Roles table
CREATE TABLE IF NOT EXISTS roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255) NOT NULL
);

-- Seed Standard Roles
INSERT INTO roles (name, description) VALUES
    ('ROLE_STUDENT', 'Student grievance submitter and tracker'),
    ('ROLE_PARENT', 'Parent with view-only visibility over linked children grievances'),
    ('ROLE_TEACHER', 'Academic teacher managing course-related grievances'),
    ('ROLE_DEPARTMENT_STAFF', 'Department staff triaging departmental queues'),
    ('ROLE_ADMIN', 'Global system administrator'),
    ('ROLE_PRINCIPAL', 'Executive leadership with read-only analytics')
ON CONFLICT (name) DO NOTHING;

-- 2. Departments table
CREATE TABLE IF NOT EXISTS departments (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed Standard Departments
INSERT INTO departments (name, code) VALUES
    ('Academic Affairs', 'ACADEMIC'),
    ('Hostel & Residential', 'HOSTEL'),
    ('Campus Transport', 'TRANSPORT'),
    ('Canteen & Dining', 'CANTEEN'),
    ('Campus Infrastructure', 'INFRASTRUCTURE'),
    ('IT & Digital Services', 'IT_SERVICES'),
    ('Central Library', 'LIBRARY'),
    ('Campus Security', 'SECURITY'),
    ('General Administration', 'ADMINISTRATION')
ON CONFLICT (code) DO NOTHING;

-- 3. Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    phone_number VARCHAR(30),
    role_id BIGINT NOT NULL REFERENCES roles(id),
    department_id BIGINT REFERENCES departments(id),
    is_active BOOLEAN DEFAULT TRUE,
    is_email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role_id ON users(role_id);
CREATE INDEX IF NOT EXISTS idx_users_dept_id ON users(department_id);

-- 4. Refresh Tokens table
CREATE TABLE IF NOT EXISTS refresh_tokens (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_refresh_tokens_hash ON refresh_tokens(token_hash);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user ON refresh_tokens(user_id);
