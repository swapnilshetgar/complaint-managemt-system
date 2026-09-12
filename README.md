# AI-Powered School Complaint Management System (SCMS)

[![CI Build](https://github.com/ARBiradar/complaint-managemt-system/actions/workflows/ci.yml/badge.svg)](https://github.com/ARBiradar/complaint-managemt-system/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16%20%2B%20pgvector-blue.svg)](https://github.com/pgvector/pgvector)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688.svg)](https://fastapi.tiangolo.com/)

An enterprise-grade, portfolio-defining grievance and complaint platform for educational institutions (students, parents, teachers, and staff). An AI intelligence layer classifies, prioritizes, summarizes, deduplicates, and routes every complaint — while humans retain absolute control over resolutions and formal closures.

---

## Architecture Overview

```
school-complaint-management/
├── frontend/            # React 18+ + Vite + TypeScript + Tailwind CSS
├── backend/             # Spring Boot 3.x modular monolith (Java 21/25 LTS)
├── ai-service/          # Python FastAPI microservice (swappable LLM providers)
├── database/            # PostgreSQL 16 + pgvector migrations & seed data
├── docker/              # Docker Compose orchestration
├── docs/                # Architecture diagrams, database schemas, OpenAPI specs
└── .github/workflows/   # Automated CI/CD pipeline
```

---

## Tech Stack Matrix

| Layer | Technology | Purpose |
|---|---|---|
| **Backend** | Java 21/25 LTS + Spring Boot 3.x | Enterprise modular monolith core |
| **Security** | Spring Security 6 + JWT + BCrypt | Stateless authentication, refresh rotation, RBAC |
| **Database** | PostgreSQL 16 + pgvector | Relational schema with native vector similarity |
| **Cache / Queue** | Redis | Session blacklist, rate limiting, and caching |
| **AI Layer** | Python FastAPI + Swappable LLMs | Categorization, priority, sentiment, deduplication |
| **Frontend** | React 18 + Vite + TypeScript | Modern, high-performance client SPA |
| **Styling** | Tailwind CSS + Lucide Icons | Sleek modern aesthetics, dark/light theme |
| **Realtime** | WebSocket (STOMP over SockJS) | Real-time notifications and queue refreshes |
| **Migrations** | Flyway | Versioned, zero-drift database migrations |
| **Docs** | springdoc-openapi (Swagger UI) | Auto-generated interactive API documentation |

---

## Quickstart (Development Setup)

### 1. Prerequisites
- Java 21 or 25 LTS
- Node.js 18+ and npm
- Python 3.11+
- Docker & Docker Compose

### 2. Environment Setup
```bash
cp .env.example .env
```

### 3. Start Supporting Services (Database & Redis)
```bash
docker compose -f docker/docker-compose.yml up -d
```

### 4. Run Backend
```bash
cd backend
./mvnw spring-boot:run
```
- Swagger UI will be available at: `http://localhost:8080/swagger-ui/index.html`
- Health check endpoint: `http://localhost:8080/api/v1/health`

### 5. Run Frontend
```bash
cd frontend
npm install
npm run dev
```
- Web application will be available at: `http://localhost:5173`

### 6. Run AI Microservice (Optional / Graceful Degradation)
```bash
cd ai-service
python -m venv .venv
source .venv/bin/activate  # Or .venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

---

## Role-Based Access Control (RBAC)

| Role | Default Access Scope |
|---|---|
| `STUDENT` | Register, submit grievances, track own tickets, upload evidence, comment, rate resolution |
| `PARENT` | Scoped strictly to linked children's grievances |
| `TEACHER` | Assigned grievances, internal notes, request clarification, mark resolved |
| `DEPARTMENT_STAFF` | Scoped to departmental queues (IT, Hostel, Transport, Canteen, etc.) |
| `ADMIN` | Global oversight, reassignment, AI review, escalation policies, audit logs |
| `PRINCIPAL` | Read-only executive analytics dashboard & critical alerts feed |

---

## Phase Status Roadmap

- [x] **Phase 1: Foundation & Monolith Skeleton**
- [ ] **Phase 2: Auth & RBAC (Review Checkpoint)**
- [ ] **Phase 3: Complaint Core & Lifecycle State Machine**
- [ ] **Phase 4: Frontend Core Flows & UI Experience**
- [ ] **Phase 5: Realtime Notifications & SLA Engine**
- [ ] **Phase 6: FastAPI AI Microservice & pgvector Integration**
- [ ] **Phase 7: Admin Analytics & Management Dashboard**
- [ ] **Phase 8: Hardening, Security, & Testing**
- [ ] **Phase 9: Demo Seed Data, Documentation & Final Delivery**
