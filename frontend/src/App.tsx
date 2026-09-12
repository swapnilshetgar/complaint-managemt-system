import React from 'react';
import { HealthMonitor } from './components/HealthMonitor';
import { 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  GitBranch, 
  BookOpen, 
  ExternalLink, 
  Workflow, 
  Users, 
  Cpu, 
  Database, 
  Clock, 
  BellRing 
} from 'lucide-react';

export const App: React.FC = () => {
  const roles = [
    { name: 'STUDENT', desc: 'Submit grievances, upload evidence, track progress, comment, and rate resolutions.' },
    { name: 'PARENT', desc: 'Monitor and review grievances associated with enrolled children with read-only guards.' },
    { name: 'TEACHER', desc: 'Manage assigned academic grievances, request student info, and update status.' },
    { name: 'DEPARTMENT_STAFF', desc: 'Scoped queues across Hostel, Transport, Canteen, Infrastructure, IT, etc.' },
    { name: 'ADMIN', desc: 'Enterprise management, reassignment, AI recommendation review, and audit trail.' },
    { name: 'PRINCIPAL', desc: 'Executive dashboard with department SLA metrics, turnaround trends, and sentiment radar.' },
  ];

  const lifecycleStages = [
    { title: 'SUBMITTED', desc: 'Initial logging by student' },
    { title: 'AI_ANALYZED', desc: 'Priority, sentiment & category tagged' },
    { title: 'ASSIGNED', desc: 'Routed to specific department queue' },
    { title: 'IN_PROGRESS', desc: 'Active investigation by staff' },
    { title: 'RESOLVED', desc: 'Staff records resolution note' },
    { title: 'VERIFIED', desc: 'Student confirms or auto-verifies' },
    { title: 'CLOSED', desc: 'Formal closure & archive' },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-tight text-base font-['Outfit']">SCMS</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  Phase 1 Ready
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block -mt-0.5">School Complaint Management System</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/swagger-ui/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>Swagger API</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>

            <a
              href="https://github.com/ARBiradar/complaint-managemt-system"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60 transition"
            >
              <GitBranch className="w-3.5 h-3.5 text-brand-400" />
              <span className="hidden sm:inline">GitHub Repo</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-8 space-y-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl p-8 lg:p-12 border border-slate-800/80 bg-gradient-to-b from-slate-900/90 via-slate-900/50 to-slate-950/80 shadow-2xl">
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-24 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-brand-500/10 text-brand-300 border border-brand-500/20">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Portfolio-Grade Architecture — Java 21/25 + Spring Boot 3 + pgvector</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-['Outfit'] leading-tight">
              AI-Powered School <br className="hidden sm:inline"/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-indigo-400 to-purple-400">
                Complaint Management System
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed font-normal">
              A comprehensive grievance platform where AI categorizes, prioritizes, detects duplicates via pgvector, and summarizes complaints — while school administrators and staff retain absolute authority over ticket resolution and closures.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-brand-400" /> Spring Boot 3.3.4
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 flex items-center gap-1.5">
                <Database className="w-3 h-3 text-indigo-400" /> PostgreSQL 16 + pgvector
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-emerald-400" /> Python FastAPI
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-amber-400" /> SLA Escalation Engine
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 flex items-center gap-1.5">
                <BellRing className="w-3 h-3 text-purple-400" /> WebSocket (STOMP)
              </span>
            </div>
          </div>
        </section>

        {/* Live Backend Telemetry & Diagnostic Card */}
        <section>
          <HealthMonitor />
        </section>

        {/* Complaint Lifecycle State Machine Stepper */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Workflow className="w-5 h-5 text-brand-400" />
            <h2 className="text-xl font-bold text-white tracking-tight font-['Outfit']">
              Complaint Lifecycle State Machine
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Validated enum transitions enforced in service layer with audit logging at every step.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-2">
            {lifecycleStages.map((stage, idx) => (
              <div 
                key={stage.title} 
                className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-brand-500/30 transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono text-slate-500 font-bold">0{idx + 1}</span>
                  <h3 className="text-xs font-bold text-slate-200 mt-1">{stage.title}</h3>
                </div>
                <p className="text-[11px] text-slate-400 mt-2 leading-snug">{stage.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Role-Based Access Control (RBAC) */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white tracking-tight font-['Outfit']">
              Role-Based Access Control (RBAC)
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Enforced via Spring Security 6 method security and strict object-level ownership checks.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {roles.map((role) => (
              <div 
                key={role.name} 
                className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/30 transition group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {role.name}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 px-4 text-center text-xs text-slate-500">
        <p>AI-Powered School Complaint Management System (SCMS) &bull; Phase 1 Foundation Active</p>
      </footer>
    </div>
  );
};
