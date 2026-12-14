export function DevoCopilotCardPreview() {
  const steps = [
    { label: "Alert received", tone: "bg-violet-400" },
    { label: "Enrich IP", tone: "bg-sky-400" },
    { label: "Check reputation", tone: "bg-amber-400" },
    { label: "Create case", tone: "bg-emerald-400" },
  ];
  return (
    <div className="border border-slate-200 bg-[#f8fafc] p-3">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="text-[9px] font-semibold text-slate-700">SOAR · Playbook editor</span>
        <span className="bg-emerald-50 px-1.5 py-1 text-[8px] text-emerald-700">Draft</span>
      </div>
      <div className="grid grid-cols-[1fr_.82fr] gap-2 pt-3">
        <div className="space-y-2">
          {steps.map((step) => (
            <div key={step.label} className="flex items-center gap-1.5 border border-slate-200 bg-white px-2 py-2">
              <span className={`h-2 w-2 ${step.tone}`} />
              <span className="text-[8px] text-slate-600">{step.label}</span>
            </div>
          ))}
        </div>
        <div className="border border-slate-200 bg-white p-2">
          <div className="flex items-center gap-1 text-[8px] font-semibold text-slate-700"><span className="bg-indigo-600 p-1 text-white">✦</span>Copilot</div>
          <div className="mt-3 bg-slate-50 p-2 text-[8px] leading-4 text-slate-500">What can I help you with?</div>
          <div className="mt-2 space-y-1"><div className="h-4 border border-slate-100"/><div className="h-4 border border-slate-100"/></div>
        </div>
      </div>
    </div>
  );
}
