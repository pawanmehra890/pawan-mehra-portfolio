import { Bot, Building2, Globe2, MessageSquare, ShieldCheck, Sparkles, TrainFront, Video } from 'lucide-react';

export default function ProjectBlueprint({ type }) {
  if (type === 'bharat') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0f172a] via-[#131c33] to-[#0a1020] p-5 text-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] text-amber-300">
            <Globe2 className="h-3 w-3" />
            bharatskillexchange.com
          </span>
          <span className="rounded-lg border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
            EN / हिंदी
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2">
          {['Learners', 'Trainers', 'Sponsors'].map((role) => (
            <div
              key={role}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center"
            >
              <p className="font-semibold text-white">{role}</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Role Portal</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-[11px] text-emerald-300">
          <span>AI Resume Builder + Psychometric Flow</span>
          <span className="font-mono">Verified Badges</span>
        </div>
      </div>
    );
  }

  if (type === 'dmrc') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#101626] via-[#141d31] to-[#090d16] p-5 text-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 font-mono text-[10px] text-rose-300">
            <TrainFront className="h-3 w-3" />
            DMRC Internal HRMS
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
            <ShieldCheck className="h-3 w-3" />
            RBAC Active
          </span>
        </div>

        <div className="my-3 space-y-2">
          {[
            { label: 'Attendance & Shift Logs', status: 'Synced' },
            { label: 'Leave Workflow Approval', status: 'Manager Tier' },
            { label: 'Employee Profile & Dashboards', status: 'Redux Store' }
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
            >
              <span className="text-slate-200">{row.label}</span>
              <span className="font-mono text-[10px] text-emerald-300">{row.status}</span>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-mono text-slate-400">
          Apply → Review → Approve / Reject Pipeline
        </div>
      </div>
    );
  }

  if (type === 'ezattain') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0e1922] via-[#112230] to-[#081017] p-5 text-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-2.5 py-1 font-mono text-[10px] text-teal-300">
            <Building2 className="h-3 w-3" />
            ezattain.com
          </span>
          <span className="font-mono text-[10px] text-slate-400">Shelter SaaS</span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2.5">
          {[
            { title: 'Bed Allocation', metric: 'Live Occupancy' },
            { title: 'Client Management', metric: 'Intake Flows' },
            { title: 'Resource Tracking', metric: 'Inventory' },
            { title: 'Admin Workflows', metric: 'Redux State' }
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
            >
              <p className="font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 font-mono text-[10px] text-teal-300">{item.metric}</p>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-mono text-slate-400">
          Community Operations Platform • React + Redux Toolkit
        </div>
      </div>
    );
  }

  if (type === 'milan') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#171128] via-[#1a1333] to-[#0b0916] p-5 text-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-2.5 py-1 font-mono text-[10px] text-violet-300">
            <Video className="h-3 w-3" />
            Milan 1-on-1 Live
          </span>
          <span className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            Quick Hide + Zero Log
          </span>
        </div>

        <div className="my-3 space-y-2 rounded-2xl border border-white/10 bg-black/30 p-3">
          <div className="flex items-center gap-2 text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-semibold">Riya (Gemini AI Companion)</span>
          </div>
          <p className="rounded-xl bg-white/5 px-3 py-2 text-[11px] text-slate-200">
            &ldquo;Hey! Abhi koi match online nahi hai — tab tak Hinglish me baat karein?&rdquo;
          </p>
        </div>

        <div className="font-mono text-[10px] text-slate-400">
          Node.js • Google Gemini API • PostgreSQL • Vercel
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0d1920] via-[#10212b] to-[#070f14] p-5 text-xs">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
          <Bot className="h-3 w-3" />
          AI E-Commerce Agent
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
          <MessageSquare className="h-3 w-3" />
          WhatsApp Alerts
        </span>
      </div>

      <div className="my-3 space-y-2 rounded-2xl border border-white/10 bg-black/30 p-3 font-mono text-[11px]">
        <p className="text-slate-300">&gt; &ldquo;Aaj ke pending COD orders dikhao&rdquo;</p>
        <p className="text-cyan-300">✓ Guardrail check passed → Safe PostgreSQL query</p>
        <p className="text-emerald-300">✓ 14 WhatsApp delivery updates triggered</p>
      </div>

      <div className="font-mono text-[10px] text-slate-400">
        Natural Language → Safe SQL → Automated Actions
      </div>
    </div>
  );
}
