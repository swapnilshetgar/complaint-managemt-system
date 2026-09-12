import React, { useState } from 'react';
import { HealthMonitor } from './components/HealthMonitor';
import { AuthModal } from './components/AuthModal';
import { RbacGuardTester } from './components/RbacGuardTester';
import { useAuthStore } from './store/authStore';
import { logoutUser } from './api/client';
import { 
  ShieldCheck, 
  Layers, 
  GitBranch, 
  BookOpen, 
  ExternalLink, 
  Workflow, 
  Users, 
  Cpu, 
  Database, 
  Clock, 
  BellRing,
  LogIn,
  LogOut,
  User as UserIcon,
  Shield
} from 'lucide-react';

export const App: React.FC = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');

  const { user, isAuthenticated } = useAuthStore();

  const handleOpenAuth = (tab: 'login' | 'register') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const handleLogout = async () => {
    await logoutUser();
  };

  const roles = [
    { name: 'ROLE_STUDENT', title: 'STUDENT', desc: 'Submit grievances, upload evidence, track progress, comment, and rate resolutions.' },
    { name: 'ROLE_PARENT', title: 'PARENT', desc: 'Monitor and review grievances associated with enrolled children with read-only guards.' },
    { name: 'ROLE_TEACHER', title: 'TEACHER', desc: 'Manage assigned academic grievances, request student info, and update status.' },
    { name: 'ROLE_DEPARTMENT_STAFF', title: 'DEPARTMENT STAFF', desc: 'Scoped queues across Hostel, Transport, Canteen, Infrastructure, IT, etc.' },
    { name: 'ROLE_ADMIN', title: 'ADMIN', desc: 'Enterprise management, reassignment, AI recommendation review, and audit trail.' },
    { name: 'ROLE_PRINCIPAL', title: 'PRINCIPAL', desc: 'Executive dashboard with department SLA metrics, turnaround trends, and sentiment radar.' },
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
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-tight text-base font-['Outfit']">SCMS</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Phase 2 Active
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block -mt-0.5">School Complaint Management System</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/swagger-ui/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              <span>Swagger API</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>

            <a
              href="https://github.com/ARBiradar/complaint-managemt-system"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition"
            >
              <GitBranch className="w-3.5 h-3.5 text-brand-400" />
              <span>GitHub</span>
            </a>

            {/* Auth Profile / Login Button */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80">
                  <div className="w-6 h-6 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-xs">
                    {user.fullName.charAt(0)}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-semibold text-white truncate max-w-[120px]">{user.fullName}</div>
                    <div className="text-[10px] text-indigo-400 font-mono -mt-0.5">{user.role}</div>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-700/50 transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenAuth('login')}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/60 transition"
                >
                  <LogIn className="w-3.5 h-3.5 text-brand-400" />
                  <span>Sign In</span>
                </button>
                <button
                  onClick={() => handleOpenAuth('register')}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-600/30 transition"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Register</span>
                </button>
              </div>
            )}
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Phase 2 Live: Spring Security 6 &bull; JWT Token Rotation &bull; RBAC Engine</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-['Outfit'] leading-tight">
              AI-Powered School <br className="hidden sm:inline"/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-indigo-400 to-purple-400">
                Complaint Management System
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed font-normal">
              A production-grade grievance platform where AI categorizes, prioritizes, detects duplicates via pgvector, and summarizes complaints — with full role-based access control and object-level security.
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

        {/* Phase 2: Live RBAC & JWT Guard Verification */}
        <section>
          <RbacGuardTester />
        </section>

        {/* Phase 1: Live Backend Telemetry & Diagnostic Card */}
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
                className={`p-5 rounded-2xl bg-slate-900/50 border transition group ${
                  user?.role === role.name 
                    ? 'border-brand-500/60 shadow-lg shadow-brand-500/10 bg-slate-900/90' 
                    : 'border-slate-800/80 hover:border-indigo-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {role.title}
                  </span>
                  {user?.role === role.name && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-brand-500 text-white">
                      Your Current Role
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authModalTab}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 px-4 text-center text-xs text-slate-500">
        <p>AI-Powered School Complaint Management System (SCMS) &bull; Phase 2 Auth &amp; RBAC Active</p>
      </footer>
    </div>
  );
};
