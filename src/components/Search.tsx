import { useTasks } from '../context/TaskContext';
import type { FilterPriority } from '../types/task';

export default function Search() {
  const { searchQuery, setSearchQuery, selectedPriority, setSelectedPriority, counts } = useTasks();

  const filters: { key: FilterPriority; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'high', label: 'High', count: counts.high },
    { key: 'medium', label: 'Medium', count: counts.medium },
    { key: 'low', label: 'Low', count: counts.low },
  ];

  return (
    <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      <div className="relative flex-1">
        <svg className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" fill-rule="evenodd" d="M14.385 15.446a6.751 6.751 0 1 1 1.06-1.06l5.156 5.155a.75.75 0 1 1-1.06 1.06zM6.46 13.884a5.25 5.25 0 1 1 7.43-.005l-.005.005l-.005.004a5.25 5.25 0 0 1-7.42-.004" clip-rule="evenodd" /></svg>
        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tasks by title or description..." className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200/80 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400" />
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        {filters.map((filter) => {
          const isActive = selectedPriority === filter.key;
          return (
            <button key={filter.key} type="button" onClick={() => setSelectedPriority(filter.key)} className={`px-4 py-2.5 rounded-xl text-base font-medium flex items-center gap-2 cursor-pointer transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50'}`}>
              <span>{filter.label}</span>
              <span className={`text-sm px-2 py-0.5 rounded ${isActive ? 'bg-indigo-500 text-white' : 'text-slate-400'}`}>{filter.count}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}