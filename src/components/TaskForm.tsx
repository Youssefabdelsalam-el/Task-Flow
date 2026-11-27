import { useState, type FormEvent } from 'react';
import { useTasks } from '../context/TaskContext';
import type { Priority } from '../types/task';

export function TaskForm() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function getPriorityColor() {
    if (priority === 'high') return 'text-rose-500';
    if (priority === 'low') return 'text-sky-600';
    return 'text-amber-600';
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({ title, description, priority });
    setTitle('');
    setDescription('');
    setPriority('medium');
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs to be done?" className="flex-1 px-4 py-3 rounded-xl border border-slate-200/90 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400" />

        <div className="relative flex items-center">
            <span className={`w-2.5 h-2.5 rounded-full left-3.5 absolute pointer-events-none ${priority === 'high' ? 'bg-rose-500' : priority === 'low' ? 'bg-sky-600' : 'bg-amber-600'}`} />
            <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className={`pl-8 pr-4 py-3 rounded-xl border border-slate-200/90 text-base font-medium bg-white focus:outline-none focus:border-indigo-400 ${getPriorityColor()}`}>
                <option value="low" className="text-sky-600">Low Priority</option>
                <option value="medium" className="text-amber-600">Medium Priority</option>
                <option value="high" className="text-rose-500">High Priority</option>
            </select>
        </div>

        <button type="submit" className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-medium cursor-pointer transition-colors shrink-0">+ Add Task</button>
      </div>

      <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add a short description (optional)..." className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-[#FAF8FF]/50 text-base text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-300 focus:bg-white" />
    </form>
  );
}