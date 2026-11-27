import { useTasks } from '../context/TaskContext';

export default function HeaderStats() {
  const { tasks } = useTasks();

  const totalCount = tasks.length;
  const completedCount = tasks.filter((item) => item.completed).length;

  let percentage = 0;
  if (totalCount > 0) {
    percentage = Math.round((completedCount / totalCount) * 100);
  }

  const urgentCount = tasks.filter((item) => item.priority === 'high' && !item.completed).length;

  return (
    <div className="space-y-7">
      <header className="bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center gap-3.5">
          <img src="./public/Logo.png" alt="Logo"/>
          <span className="text-xl font-semibold text-slate-800 tracking-tight">TaskFlow</span>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 px-7 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between gap-3 text-base mb-3.5">
            <span className="text-slate-600 font-medium">{completedCount} of {totalCount} tasks completed</span>
            <div className="flex items-center gap-3.5">
              <span className="font-semibold text-indigo-600 text-base">{percentage}%</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-1 rounded-full bg-rose-50 text-rose-500 border border-rose-100"><span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />{urgentCount} Urgent Tasks</span>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${percentage}%` }} />
          </div>
        </div>
      </section>
    </div>
  );
}