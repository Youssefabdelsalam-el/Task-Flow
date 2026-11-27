import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import type { Priority, Task } from '../types/task';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { toggleTask, deleteTask, updateTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editPriority, setEditPriority] = useState<Priority>(task.priority);

  function getBadgeStyle() {
    if (task.priority === 'high') return 'bg-rose-50 text-rose-500';
    if (task.priority === 'low') return 'bg-sky-50 text-sky-600';
    return 'bg-amber-50 text-amber-600';
  }

  function getBadgeText() {
    if (task.priority === 'high') return '• High';
    if (task.priority === 'low') return '• Low';
    return '• Medium';
  }

  function getSelectColor() {
    if (editPriority === 'high') return 'text-rose-500';
    if (editPriority === 'low') return 'text-sky-600';
    return 'text-amber-600';
  }

  function handleStartEdit() {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setIsEditing(true);
  }

  function handleSave() {
    if (!editTitle.trim()) return;
    updateTask(task.id, { title: editTitle, description: editDescription, priority: editPriority });
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <div onKeyDown={(e) => { if (e.key === 'Escape') setIsEditing(false); }} className="bg-white rounded-2xl border-2 border-indigo-400 p-7 shadow-sm space-y-4">
        <div className="flex items-center justify-between text-base">
          <span className="font-semibold text-indigo-600 flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><g fill="none"><path fill="currentColor" d="M19 13.03c.32.32.48.47.65.55a1 1 0 0 0 .8 0c.18-.08.33-.23.65-.55c.3-.31.47-.47.54-.64a1 1 0 0 0 0-.8a3 3 0 0 0-.54-.64l-.25-.25a3 3 0 0 0-.65-.55a1 1 0 0 0-.8 0a3 3 0 0 0-.64.55a3 3 0 0 0-.55.64a1 1 0 0 0 0 .8c.08.17.24.33.55.64z" opacity=".2" /><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21.42 6H2.67m9.13 6H2.68m5.05 6H2.67m17.38-3.91l-2.22-2.23m-6.1 7.06l.13-.59c.12-.56.18-.85.32-1.1s.35-.46.76-.87l5.83-5.8c.22-.23.33-.34.44-.42a1.5 1.5 0 0 1 1.71 0c.11.08.22.2.44.41c.23.23.34.34.41.45c.37.52.36 1.2 0 1.72c-.08.11-.2.22-.42.44l-5.86 5.76c-.42.4-.62.61-.87.75c-.25.13-.53.19-1.1.31l-.6.13c-.7.15-1.03.22-1.23.03c-.19-.2-.11-.54.04-1.22" /></g></svg>Editing Task</span>
          <span className="text-sm text-slate-400">Esc to cancel</span>
        </div>

        <div className="space-y-3.5">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Task Title</label>
            <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} autoFocus className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base text-slate-800 focus:outline-none focus:border-indigo-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Description</label>
            <textarea rows={2} value={editDescription} onChange={(e) => setEditDescription(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base text-slate-600 focus:outline-none focus:border-indigo-500 resize-none" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3">
            <span className="text-base text-slate-400">Priority:</span>
            <div className="relative flex items-center">
                <span className={`w-2.5 h-2.5 rounded-full left-3.5 absolute pointer-events-none ${editPriority === 'high' ? 'bg-rose-500' : editPriority === 'low' ? 'bg-sky-600' : 'bg-amber-600'}`} />
                <select value={editPriority} onChange={(e) => setEditPriority(e.target.value as Priority)} className={`pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-base font-medium bg-white focus:outline-none ${getSelectColor()}`}>
                    <option value="low" className="text-sky-600">Low Priority</option>
                    <option value="medium" className="text-amber-600">Medium Priority</option>
                    <option value="high" className="text-rose-500">High Priority</option>
                </select>
            </div>
            </div>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setIsEditing(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-base text-slate-600 hover:bg-slate-50 cursor-pointer">Cancel</button>
            <button type="button" onClick={handleSave} className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-medium cursor-pointer">Save Changes</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl border border-slate-200/80 px-7 py-6 flex items-start justify-between gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)] ${task.completed ? 'opacity-65' : ''}`}>
      <div className="flex items-start gap-4">
        <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} className="mt-1 w-5 h-5 rounded accent-indigo-600 cursor-pointer" />

        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className={`text-lg font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</h3>
            <span className={`text-sm font-medium px-3 py-0.5 rounded-full ${getBadgeStyle()}`}>{getBadgeText()}</span>
          </div>

          {task.description && <p className="text-base text-slate-400 mt-1.5">{task.description}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-slate-400 shrink-0">
        <button type="button" title="Edit" onClick={handleStartEdit} className="p-2 rounded-xl hover:bg-slate-100 hover:text-slate-600 cursor-pointer transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32"><path d="M0 0h32v32H0z" fill="none" /><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m30 7l-5-5L5 22l-2 7l7-2Zm-9-1l5 5ZM5 22l5 5Z" /></svg>
        </button>

        <button type="button" title="Delete" onClick={() => deleteTask(task.id)} className="p-2 rounded-xl hover:bg-rose-50 hover:text-rose-500 cursor-pointer transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 1024 1024"><path d="M0 0h1024v1024H0z" fill="none" /><path fill="currentColor" d="M160 256H96a32 32 0 0 1 0-64h256V96a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32v96h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32zm448-64v-64H416v64zM224 896h576V256H224zm192-128a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32m192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32" /></svg>
        </button>
      </div>
    </div>
  );
}