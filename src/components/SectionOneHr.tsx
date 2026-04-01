import React, { useState } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface EmployeeBasicInfo {
  employeeName: string;
  employeeCode: string;
  dateOfAppointment: string;
  dateOfBirth: string;
  presentPost: string;
  presentLocation: string;
}

interface AuthorityDetails {
  code: string;
  name: string;
  fromDate: string;
  toDate: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getCurrentFY(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  // Indian FY: April → March
  if (month >= 4) return `FY ${year}–${String(year + 1).slice(2)}`;
  return `FY ${year - 1}–${String(year).slice(2)}`;
}

function getCurrentQuarter(): string {
  const month = new Date().getMonth() + 1;
  if (month >= 4 && month <= 6)   return 'Q1 (Apr – Jun)';
  if (month >= 7 && month <= 9)   return 'Q2 (Jul – Sep)';
  if (month >= 10 && month <= 12) return 'Q3 (Oct – Dec)';
  return 'Q4 (Jan – Mar)';
}

// ─── Sidebar Item ─────────────────────────────────────────────────────────────
const SidebarItem = ({
  icon, label, active = false, collapsed = false,
}: {
  icon: React.ReactNode; label: string; active?: boolean; collapsed?: boolean;
}) => (
  <li>
    <a href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
      ${active
        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
        : 'text-slate-400 hover:bg-slate-700/60 hover:text-slate-100'}`}>
      <span className={`shrink-0 w-5 h-5 flex items-center justify-center ${!active ? 'group-hover:scale-110 transition-transform' : ''}`}>
        {icon}
      </span>
      {!collapsed && <span className="truncate">{label}</span>}
    </a>
  </li>
);

// ─── Step Indicator ───────────────────────────────────────────────────────────
type StepStatus = 'pending' | 'active' | 'done';

const StepIndicator = ({ statuses }: { statuses: StepStatus[] }) => {
  const labels = [
    { label: 'Fetch Employee',  sub: 'Search & verify'   },
    { label: 'Fill Authorities', sub: 'Chain of command'  },
    { label: 'Submitted',       sub: 'Cycle initiated'   },
  ];
  return (
    <div className="flex items-center">
      {labels.map((s, i) => {
        const status = statuses[i];
        return (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300
                ${status === 'done'
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : status === 'active'
                  ? 'bg-white border-white text-indigo-700 shadow-md'
                  : 'bg-white/10 border-white/30 text-white/40'}`}>
                {status === 'done'
                  ? <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                  : i + 1}
              </div>
              <div className="text-center">
                <p className={`text-[11px] font-semibold leading-tight
                  ${status === 'active' ? 'text-white' : status === 'done' ? 'text-emerald-300' : 'text-white/40'}`}>
                  {s.label}
                </p>
                <p className={`text-[10px] leading-tight ${status === 'active' ? 'text-indigo-200' : 'text-white/30'}`}>
                  {s.sub}
                </p>
              </div>
            </div>
            {i < labels.length - 1 && (
              <div className={`h-px flex-1 mx-2 mb-5 rounded transition-all duration-500
                ${statuses[i] === 'done' ? 'bg-emerald-400' : 'bg-white/20'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ─── Info Row ─────────────────────────────────────────────────────────────────
const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between py-2.5 border-b border-slate-100 last:border-0 gap-4">
    <span className="text-xs font-medium text-slate-400 pt-0.5 shrink-0 w-44 uppercase tracking-wide">{label}</span>
    <span className="text-sm font-semibold text-slate-800 text-right">{value || '—'}</span>
  </div>
);

// ─── Icons ────────────────────────────────────────────────────────────────────
const Ico = {
  Dashboard: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  Appraisal: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>,
  Employees: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
  Reports:   () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  Search:    () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
  Bell:      () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>,
  Plus:      () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4"><path d="M12 5v14M5 12h14"/></svg>,
  Check:     () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>,
  Warn:      () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>,
  Error:     () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 shrink-0"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>,
  Save:      () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>,
  Spin:      () => <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>,
  User:      () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  X:         () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M18 6L6 18M6 6l12 12"/></svg>,
};

// ─── Success Summary Panel ────────────────────────────────────────────────────
const SuccessSummary = ({
  basicInfo, forwarder, approver, reviewer, fy, quarter,
}: {
  basicInfo: EmployeeBasicInfo;
  forwarder: AuthorityDetails;
  approver: AuthorityDetails;
  reviewer: AuthorityDetails;
  fy: string;
  quarter: string;
}) => (
  <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm overflow-hidden">
    {/* Green header */}
    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-base leading-tight">Appraisal Successfully Initiated</p>
          <p className="text-emerald-100 text-xs mt-0.5">Section I complete. Review the details below and proceed to Section II.</p>
        </div>
      </div>
    </div>

    <div className="p-6 space-y-5">
      {/* Cycle meta */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Financial Year', value: fy },
          { label: 'Quarter',        value: quarter.split(' ')[0] },
          { label: 'Section',        value: 'I of IV' },
        ].map(({ label, value }) => (
          <div key={label} className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">{label}</p>
            <p className="text-sm font-bold text-slate-800">{value}</p>
          </div>
        ))}
      </div>

      {/* Target employee */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Target Employee</p>
        <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 rounded-xl p-3">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {basicInfo.employeeName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-slate-800 truncate">{basicInfo.employeeName}</p>
            <p className="text-xs text-slate-500">{basicInfo.employeeCode} · {basicInfo.presentPost}</p>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>Verified
          </span>
        </div>
      </div>

      {/* Authority chain */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Authority Chain</p>
        <div className="space-y-2">
          {[
            { role: 'Forwarder', badge: 'bg-violet-100 text-violet-700 border-violet-200', data: forwarder },
            { role: 'Approver',  badge: 'bg-indigo-100 text-indigo-700 border-indigo-200',  data: approver  },
            { role: 'Reviewer',  badge: 'bg-sky-100 text-sky-700 border-sky-200',           data: reviewer  },
          ].map(({ role, badge, data }) => (
            <div key={role} className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 gap-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 ${badge}`}>{role}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-800 truncate">{data.name || '—'}</p>
                <p className="text-[10px] text-slate-400 font-mono">{data.code}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-slate-500">{data.fromDate}</p>
                <p className="text-[10px] text-slate-500">{data.toDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Proceed CTA */}
      <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-bold py-3 px-4 rounded-xl transition-all duration-150 shadow-md shadow-indigo-500/25">
        Proceed to Section II →
      </button>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SectionOneHR() {

  // ── All original state (UNCHANGED) ──────────────────────────────────────
  const [employeeCode, setEmployeeCode] = useState<string>('');
  const [basicInfo,    setBasicInfo]    = useState<EmployeeBasicInfo | null>(null);
  const [forwarder,    setForwarder]    = useState<AuthorityDetails>({ code: '', name: '', fromDate: '', toDate: '' });
  const [approver,     setApprover]     = useState<AuthorityDetails>({ code: '', name: '', fromDate: '', toDate: '' });
  const [reviewer,     setReviewer]     = useState<AuthorityDetails>({ code: '', name: '', fromDate: '', toDate: '' });
  const [loading,      setLoading]      = useState<boolean>(false);
  const [error,        setError]        = useState<string | null>(null);
  const [success,      setSuccess]      = useState<string | null>(null);

  // ── UI-only state ────────────────────────────────────────────────────────
  const [sidebarCollapsed,  setSidebarCollapsed]  = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);
  const [submitted,         setSubmitted]         = useState(false);

  // ── Derived values ───────────────────────────────────────────────────────
  const fy      = getCurrentFY();
  const quarter = getCurrentQuarter();
  const today   = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const completenessItems = [
    !!basicInfo,
    !!(forwarder.code && forwarder.name && forwarder.fromDate && forwarder.toDate),
    !!(approver.code  && approver.name  && approver.fromDate  && approver.toDate),
    !!(reviewer.code  && reviewer.name  && reviewer.fromDate  && reviewer.toDate),
  ];
  const completePct = Math.round((completenessItems.filter(Boolean).length / completenessItems.length) * 100);

  const statusLabel = submitted
    ? { text: 'Submitted',      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' }
    : !basicInfo
    ? { text: 'Not Started',    cls: 'bg-slate-100 text-slate-500 border-slate-200',       dot: 'bg-slate-400' }
    : completePct === 100
    ? { text: 'Ready to Submit', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200',     dot: 'bg-indigo-500' }
    : { text: 'In Progress',    cls: 'bg-amber-50 text-amber-700 border-amber-200',         dot: 'bg-amber-500 animate-pulse' };

  const stepStatuses: StepStatus[] = [
    basicInfo ? 'done'   : 'active',
    submitted ? 'done'   : basicInfo ? 'active' : 'pending',
    submitted ? 'active' : 'pending',
  ];

  // ── Duplicate check helper ───────────────────────────────────────────────
  const getDuplicateWarning = (code: string, selfRole: string): string | null => {
    if (!code) return null;
    const others = [
      { role: 'Target Employee', code: employeeCode },
      { role: 'Forwarder',       code: forwarder.code },
      { role: 'Approver',        code: approver.code  },
      { role: 'Reviewer',        code: reviewer.code  },
    ].filter(r => r.role !== selfRole);
    const match = others.find(r => r.code !== '' && r.code === code);
    return match ? `Already used as ${match.role}` : null;
  };

  // ── All original logic (UNCHANGED) ──────────────────────────────────────
  const fetchEmployeeData = async (code: string): Promise<EmployeeBasicInfo> => {
    const response = await fetch(`http://localhost:8083/api/v1/appraisals/basic-info/${code}`);
    if (!response.ok) throw new Error(`Employee code ${code} not found.`);
    return await response.json();
  };

  const handleFetchMainInfo = async () => {
    if (!employeeCode) return;
    setLoading(true); setError(null); setSuccess(null);
    try {
      const data = await fetchEmployeeData(employeeCode);
      setBasicInfo(data);
    } catch (err: any) {
      setError(err.message);
      setBasicInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthorityCodeBlur = async (
    code: string, role: 'forwarder' | 'approver' | 'reviewer'
  ) => {
    if (!code) return;
    const displayRole = role.charAt(0).toUpperCase() + role.slice(1);
    const warn = getDuplicateWarning(code, displayRole);
    if (warn) { setError(warn); return; }
    try {
      const data = await fetchEmployeeData(code);
      if (role === 'forwarder') setForwarder(prev => ({ ...prev, name: data.employeeName }));
      if (role === 'approver')  setApprover(prev  => ({ ...prev, name: data.employeeName }));
      if (role === 'reviewer')  setReviewer(prev  => ({ ...prev, name: data.employeeName }));
    } catch (err: any) {
      setError(`Warning: ${err.message}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // All fields are mandatory
    const missing: string[] = [];
    if (!forwarder.code || !forwarder.fromDate || !forwarder.toDate) missing.push('Forwarder');
    if (!approver.code  || !approver.fromDate  || !approver.toDate)  missing.push('Approver');
    if (!reviewer.code  || !reviewer.fromDate  || !reviewer.toDate)  missing.push('Reviewer');
    if (missing.length) {
      setError(`Please complete all fields for: ${missing.join(', ')}.`);
      return;
    }

    // Duplicate code validation across all roles
    const allCodes = [
      { role: 'Target Employee', code: employeeCode  },
      { role: 'Forwarder',       code: forwarder.code },
      { role: 'Approver',        code: approver.code  },
      { role: 'Reviewer',        code: reviewer.code  },
    ];
    const seen = new Map<string, string>();
    for (const { role, code } of allCodes) {
      if (seen.has(code)) {
        setError(`Duplicate code detected: "${code}" is assigned to both ${seen.get(code)} and ${role}.`);
        return;
      }
      seen.set(code, role);
    }

    setLoading(true); setError(null); setSuccess(null);

    const payload = {
      employeeCode,
      cycleId: 1,
      forwarderCode:     forwarder.code,
      forwarderFromDate: forwarder.fromDate,
      forwarderToDate:   forwarder.toDate,
      approverCode:      approver.code,
      approverFromDate:  approver.fromDate,
      approverToDate:    approver.toDate,
      reviewerCode:      reviewer.code,
      reviewerFromDate:  reviewer.fromDate,
      reviewerToDate:    reviewer.toDate,
    };

    try {
      const response = await fetch('http://localhost:8083/api/v1/appraisals/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Failed to initiate appraisal.');
      setSuccess('Appraisal successfully initiated.');
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Authority rows config ────────────────────────────────────────────────
  const authorityRows = [
    { role: 'Forwarder', badge: 'bg-violet-100 text-violet-700', state: forwarder, setter: setForwarder, blurRole: 'forwarder' as const },
    { role: 'Approver',  badge: 'bg-indigo-100 text-indigo-700', state: approver,  setter: setApprover,  blurRole: 'approver'  as const },
    { role: 'Reviewer',  badge: 'bg-sky-100 text-sky-700',       state: reviewer,  setter: setReviewer,  blurRole: 'reviewer'  as const },
  ];

  const triggerSubmit = () => {
    const form = document.getElementById('appraisal-form') as HTMLFormElement | null;
    if (form) form.requestSubmit();
  };

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">

      {/* Mobile overlay */}
      {sidebarMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarMobileOpen(false)}
        />
      )}

      {/* ════════════════════════════
          SIDEBAR
      ════════════════════════════ */}
      <aside className={`fixed lg:relative z-30 h-full flex flex-col bg-slate-900 transition-all duration-300 shrink-0
        ${sidebarMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${sidebarCollapsed  ? 'w-16' : 'w-60'}`}>

        {/* Logo */}
        <div className={`flex items-center gap-3 px-4 py-5 border-b border-slate-700/60 ${sidebarCollapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/30">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="w-4 h-4">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          {!sidebarCollapsed && (
            <div>
              <p className="text-white text-sm font-bold leading-tight">HRMS Portal</p>
              <p className="text-slate-400 text-[10px] leading-tight">Enterprise Suite</p>
            </div>
          )}
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-2 py-4 overflow-y-auto">
          {!sidebarCollapsed && (
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold px-3 mb-2">Main Menu</p>
          )}
          <ul className="space-y-0.5">
            <SidebarItem icon={<Ico.Dashboard />} label="Dashboard"  collapsed={sidebarCollapsed} />
            <SidebarItem icon={<Ico.Appraisal />} label="Appraisals" collapsed={sidebarCollapsed} active />
            <SidebarItem icon={<Ico.Employees />} label="Employees"  collapsed={sidebarCollapsed} />
            <SidebarItem icon={<Ico.Reports />}   label="Reports"    collapsed={sidebarCollapsed} />
          </ul>
        </nav>

        {/* New appraisal CTA */}
        <div className={`p-3 border-t border-slate-700/60 ${sidebarCollapsed ? 'flex justify-center' : ''}`}>
          {sidebarCollapsed
            ? <button className="w-9 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white transition-colors"><Ico.Plus /></button>
            : <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors shadow-md shadow-indigo-500/30">
                <Ico.Plus /> New Appraisal
              </button>
          }
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarCollapsed(c => !c)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-white border border-slate-200 rounded-full items-center justify-center shadow-sm hover:bg-slate-50 z-10"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
            className={`w-3 h-3 text-slate-500 transition-transform duration-200 ${sidebarCollapsed ? 'rotate-180' : ''}`}>
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
      </aside>

      {/* ════════════════════════════
          MAIN CONTENT
      ════════════════════════════ */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 flex items-center justify-between gap-4 shrink-0 z-10">
          <div className="flex items-center gap-3">
            {/* Hamburger */}
            <button
              onClick={() => setSidebarMobileOpen(o => !o)}
              className="lg:hidden p-1.5 rounded-md hover:bg-slate-100 text-slate-600"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-sm">
              <span className="text-slate-400 hidden sm:inline">Appraisals</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="text-slate-800 font-semibold">Section I — Initiation</span>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
              <Ico.Bell />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </button>
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                HR
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-slate-700 leading-tight">HR Admin</p>
                <p className="text-[10px] text-slate-400 leading-tight">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable body */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto space-y-5">

            {/* ── Hero Card ── */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 shadow-xl shadow-indigo-200 p-6 lg:p-7">
              <div className="absolute -top-8 -right-8 w-44 h-44 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute -bottom-6 right-16 w-28 h-28 rounded-full bg-violet-500/20 pointer-events-none" />

              <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white/15 text-white/90 px-2.5 py-1 rounded-full border border-white/20">
                      Official Record
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-400/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-400/30">
                      {fy}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white/10 text-white/70 px-2.5 py-1 rounded-full border border-white/15">
                      {quarter.split(' ')[0]}
                    </span>
                  </div>
                  <h1 className="text-lg lg:text-xl font-bold text-white leading-tight">
                    Employee Performance Appraisal Report (EPAR)
                  </h1>
                  <p className="text-indigo-200 text-sm mt-1">Section I — Basic Information & Authority Assignment</p>
                  <p className="text-indigo-300/60 text-xs mt-1.5">{quarter} · Initiated {today}</p>
                </div>

                {/* Step progress */}
                <div className="lg:min-w-[300px] xl:min-w-[360px] bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 shrink-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-indigo-200 mb-3">Workflow Progress</p>
                  <StepIndicator statuses={stepStatuses} />
                </div>
              </div>
            </div>

            {/* ── Error alert ── */}
            {error && (
              <div className="flex items-center gap-3 p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm shadow-sm">
                <span className="text-red-500"><Ico.Error /></span>
                <span className="flex-1">{error}</span>
                <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 shrink-0 transition-colors">
                  <Ico.X />
                </button>
              </div>
            )}

            {/* ── Two-column layout ── */}
            <div className="flex gap-5 items-start">

              {/* LEFT: form content */}
              <div className="flex-1 min-w-0 space-y-5">

                {/* Employee Search — hidden after submission */}
                {!submitted && (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                      <div>
                        <h2 className="text-sm font-bold text-slate-800">Employee Lookup</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Enter the target employee code to load their profile</p>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                        <Ico.User />
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex gap-3 items-end">
                        <div className="flex-1">
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                            Target Employee Code <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                              <Ico.Search />
                            </div>
                            <input
                              type="text"
                              value={employeeCode}
                              onChange={(e) => setEmployeeCode(e.target.value.toUpperCase())}
                              onKeyDown={(e) => e.key === 'Enter' && handleFetchMainInfo()}
                              disabled={submitted}
                              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm font-mono font-semibold
                                tracking-wider text-slate-800 placeholder-slate-300 bg-slate-50 hover:bg-white
                                focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400
                                disabled:opacity-60 transition-all duration-150"
                              placeholder="e.g. EMP-1001"
                            />
                          </div>
                        </div>
                        <button
                          onClick={handleFetchMainInfo}
                          disabled={loading || !employeeCode || submitted}
                          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold
                            px-6 py-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
                            transition-all duration-150 shadow-md shadow-indigo-500/25 whitespace-nowrap"
                        >
                          {loading && !basicInfo ? <><Ico.Spin /> Fetching…</> : <><Ico.Search /> Fetch Data</>}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Success Summary — shown after submit */}
                {submitted && basicInfo && (
                  <SuccessSummary
                    basicInfo={basicInfo}
                    forwarder={forwarder}
                    approver={approver}
                    reviewer={reviewer}
                    fy={fy}
                    quarter={quarter}
                  />
                )}

                {/* Main form — shown after fetch, hidden after submit */}
                {basicInfo && !submitted && (
                  <form id="appraisal-form" onSubmit={handleSubmit} className="space-y-5">

                    {/* Basic Info */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div>
                          <h2 className="text-sm font-bold text-slate-800">Basic Information</h2>
                          <p className="text-xs text-slate-400 mt-0.5">Fetched from HR records</p>
                        </div>
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>Verified
                        </span>
                      </div>
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-10">
                        <div>
                          <InfoRow label="Employee Name"  value={basicInfo.employeeName} />
                          <InfoRow label="Employee Code"  value={basicInfo.employeeCode} />
                          <InfoRow label="Date of Birth"  value={basicInfo.dateOfBirth} />
                        </div>
                        <div>
                          <InfoRow label="Designation"         value={basicInfo.presentPost} />
                          <InfoRow label="Present Location"    value={basicInfo.presentLocation} />
                          <InfoRow label="Date of Appointment" value={basicInfo.dateOfAppointment} />
                        </div>
                      </div>
                    </div>

                    {/* Authorities Table */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div>
                          <h2 className="text-sm font-bold text-slate-800">Forwarder, Approver & Reviewing Authorities</h2>
                          <p className="text-xs text-slate-400 mt-0.5">All roles are mandatory. Each must be a unique employee — no duplicate codes.</p>
                        </div>
                        <span className="text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full shrink-0">
                          All Required
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-sm min-w-[700px]">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                              <th className="text-left text-[10px] font-bold uppercase tracking-widest text-slate-500 px-6 py-3 w-28">Role</th>
                              <th className="text-left text-[10px] font-bold uppercase tracking-widest text-slate-500 px-4 py-3 w-44">
                                Employee Code <span className="text-red-400 normal-case font-normal">*</span>
                              </th>
                              <th className="text-left text-[10px] font-bold uppercase tracking-widest text-slate-500 px-4 py-3">Authorized Name</th>
                              <th className="text-left text-[10px] font-bold uppercase tracking-widest text-slate-500 px-4 py-3 w-40">
                                From Date <span className="text-red-400 normal-case font-normal">*</span>
                              </th>
                              <th className="text-left text-[10px] font-bold uppercase tracking-widest text-slate-500 px-4 py-3 w-40">
                                To Date <span className="text-red-400 normal-case font-normal">*</span>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {authorityRows.map(({ role, badge, state, setter, blurRole }, idx) => {
                              const dupWarning = getDuplicateWarning(state.code, role);
                              return (
                                <tr key={role} className={`transition-colors duration-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'} hover:bg-indigo-50/20`}>

                                  {/* Role badge */}
                                  <td className="px-6 py-4">
                                    <span className={`inline-flex text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${badge}`}>
                                      {role}
                                    </span>
                                  </td>

                                  {/* Code input */}
                                  <td className="px-4 py-3.5">
                                    <input
                                      type="text"
                                      required
                                      value={state.code}
                                      onChange={(e) => setter(prev => ({ ...prev, code: e.target.value.toUpperCase(), name: '' }))}
                                      onBlur={() => handleAuthorityCodeBlur(state.code, blurRole)}
                                      placeholder="EMP-CODE"
                                      className={`w-full border rounded-lg px-3 py-2 text-xs font-mono font-semibold tracking-wider
                                        text-slate-800 placeholder-slate-300 bg-white
                                        focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400
                                        hover:border-slate-300 transition-all duration-150
                                        ${dupWarning ? 'border-red-300 bg-red-50 focus:ring-red-400/30 focus:border-red-400' : 'border-slate-200'}`}
                                    />
                                    {dupWarning && (
                                      <p className="flex items-center gap-1 text-[10px] text-red-500 mt-1 font-medium">
                                        <Ico.Warn /> {dupWarning}
                                      </p>
                                    )}
                                  </td>

                                  {/* Auto-filled name */}
                                  <td className="px-4 py-3.5">
                                    <div className={`px-3 py-2 rounded-lg border min-h-[36px] flex items-center transition-all duration-300
                                      ${state.name ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50 border-slate-200'}`}>
                                      {state.name
                                        ? <span className="text-xs font-semibold text-indigo-700 flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"/>
                                            {state.name}
                                          </span>
                                        : <span className="text-xs text-slate-400 italic">Auto-fills on blur…</span>
                                      }
                                    </div>
                                  </td>

                                  {/* From date */}
                                  <td className="px-4 py-3.5">
                                    <input
                                      type="date" required
                                      value={state.fromDate}
                                      onChange={(e) => setter(prev => ({ ...prev, fromDate: e.target.value }))}
                                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white
                                        focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400
                                        hover:border-slate-300 transition-all duration-150"
                                    />
                                  </td>

                                  {/* To date */}
                                  <td className="px-4 py-3.5">
                                    <input
                                      type="date" required
                                      value={state.toDate}
                                      onChange={(e) => setter(prev => ({ ...prev, toDate: e.target.value }))}
                                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white
                                        focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400
                                        hover:border-slate-300 transition-all duration-150"
                                    />
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {/* Table footer note */}
                      <div className="px-6 py-3 bg-amber-50/60 border-t border-amber-100 flex items-center gap-2">
                        <span className="text-amber-500 shrink-0"><Ico.Warn /></span>
                        <p className="text-xs text-amber-700">
                          <span className="font-semibold">Note:</span> Tab out of the code field to auto-resolve the employee name. The same employee cannot be assigned to multiple roles.
                        </p>
                      </div>
                    </div>

                    {/* Mobile submit button */}
                    <div className="xl:hidden flex justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-bold px-8 py-3 rounded-xl
                          disabled:opacity-50 transition-all duration-150 shadow-lg shadow-indigo-500/30"
                      >
                        {loading ? <><Ico.Spin /> Processing…</> : 'Validate & Initiate →'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Empty state */}
                {!basicInfo && !loading && (
                  <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 flex flex-col items-center justify-center text-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7 text-slate-300">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">No Employee Selected</p>
                      <p className="text-xs text-slate-400 mt-1">Enter an employee code above and click "Fetch Data" to begin</p>
                    </div>
                  </div>
                )}

              </div>{/* /LEFT */}

              {/* ════════════════════════════
                  RIGHT PANEL
              ════════════════════════════ */}
              <aside className="hidden xl:flex flex-col gap-4 shrink-0" style={{ width: '264px' }}>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/60">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Submission Summary</p>
                  </div>

                  <div className="p-5 space-y-3.5">

                    {/* Status */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Status</span>
                      <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusLabel.cls}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusLabel.dot}`}/>
                        {statusLabel.text}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Financial Year</span>
                      <span className="text-xs font-semibold text-slate-700">{fy}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Quarter</span>
                      <span className="text-xs font-semibold text-slate-700">{quarter.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Section</span>
                      <span className="text-xs font-semibold text-slate-700">I of IV</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Employee</span>
                      <span className="text-xs font-semibold text-slate-700 max-w-[130px] truncate text-right">
                        {basicInfo ? basicInfo.employeeName : '—'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Last Modified</span>
                      <span className="text-xs font-semibold text-slate-700">{today}</span>
                    </div>

                    {/* Completeness bar + checklist */}
                    <div className="pt-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-slate-500 font-medium">Completeness</span>
                        <span className={`text-xs font-bold ${completePct === 100 ? 'text-emerald-600' : 'text-indigo-600'}`}>
                          {completePct}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${completePct === 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-violet-500'}`}
                          style={{ width: `${completePct}%` }}
                        />
                      </div>

                      <div className="mt-3 space-y-2">
                        {[
                          { label: 'Employee fetched',   done: completenessItems[0] },
                          { label: 'Forwarder complete', done: completenessItems[1] },
                          { label: 'Approver complete',  done: completenessItems[2] },
                          { label: 'Reviewer complete',  done: completenessItems[3] },
                        ].map(({ label, done }) => (
                          <div key={label} className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${done ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                              {done && (
                                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                                </svg>
                              )}
                            </div>
                            <span className={`text-[11px] transition-colors duration-300 ${done ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons — only before submission */}
                    {!submitted && (
                      <div className="pt-1 space-y-2">
                        <button
                          onClick={triggerSubmit}
                          disabled={loading || !basicInfo}
                          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95
                            text-white text-sm font-bold py-2.5 px-4 rounded-xl
                            disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
                            transition-all duration-150 shadow-md shadow-indigo-500/25"
                        >
                          {loading ? <><Ico.Spin /> Processing…</> : 'Validate & Next Step →'}
                        </button>
                        <button
                          type="button"
                          disabled={!basicInfo}
                          className="w-full flex items-center justify-center gap-2 border border-slate-200 text-slate-600
                            hover:bg-slate-50 hover:border-slate-300 active:scale-95 text-sm font-semibold py-2.5 px-4 rounded-xl
                            disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 transition-all duration-150"
                        >
                          <Ico.Save /> Save as Draft
                        </button>
                      </div>
                    )}

                    {/* Post-submission state */}
                    {submitted && (
                      <div className="pt-1 space-y-2">
                        <div className="flex items-center justify-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                          <span className="text-emerald-500"><Ico.Check /></span>
                          <span className="text-xs font-semibold text-emerald-700">Section I Submitted</span>
                        </div>
                        <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95
                          text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-all duration-150 shadow-md shadow-indigo-500/25">
                          Go to Section II →
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </aside>

            </div>{/* /two-column */}
          </div>{/* /max-w */}
        </main>
      </div>
    </div>
  );
}