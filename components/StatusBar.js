const STEPS = [
  { key: 'pending',    label: 'Pending',    icon: '⏳', color: 'bg-amber-500' },
  { key: 'approved',   label: 'Approved',   icon: '✅', color: 'bg-google-blue' },
  { key: 'writing',    label: 'Writing',    icon: '✍️', color: 'bg-purple-500' },
  { key: 'dispatched', label: 'Dispatched', icon: '🚚', color: 'bg-orange-500' },
  { key: 'delivered',  label: 'Delivered',  icon: '📦', color: 'bg-google-green' },
];

export default function StatusBar({ status }) {
  const currentIdx = STEPS.findIndex(s => s.key === status);

  return (
    <div className="py-4">
      <div className="flex items-center">
        {STEPS.map((step, idx) => {
          const isDone = idx < currentIdx;
          const isActive = idx === currentIdx;
          return (
            <div key={step.key} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all shadow-google-sm
                  ${isDone ? 'bg-google-green text-white' : isActive ? `${step.color} text-white ring-4 ring-offset-2 ring-blue-100` : 'bg-gray-100 text-gray-400'}`}>
                  {isDone ? '✓' : step.icon}
                </div>
                <span className={`text-xs font-medium text-center leading-tight ${isActive ? 'text-google-blue' : isDone ? 'text-google-green' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-5 rounded-full ${idx < currentIdx ? 'bg-google-green' : 'bg-gray-200'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
