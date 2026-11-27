import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { FilterPriority, NewTaskInput, Task, TaskContextValue, TaskCounts } from '../types/task';

const STORAGE_KEY = 'tasks';

const defaultTasks: Task[] = [
  { id: '1', title: 'Design System Documentation & Token Sync', description: 'Update Figma token variables to match Tailwind CSS v4 color specs for the upcoming release.', priority: 'high', completed: false },
  { id: '2', title: 'Refactor Authentication Hook & JWT Refresh', description: 'Implement silent token rotation and secure HttpOnly cookie storage strategy.', priority: 'high', completed: false },
  { id: '3', title: 'Weekly Sprint Retrospective & Demo', description: 'Prepare milestone slide deck showcasing completed user stories and velocity metrics.', priority: 'medium', completed: false },
  { id: '4', title: 'Setup Next.js 15 Monorepo with Turborepo', description: 'Configure shared UI library, ESLint, Prettier, and TypeScript base config.', priority: 'low', completed: true },
  { id: '5', title: 'Conduct User Research Interviews', description: 'Synthesize feedback from 6 cohort leads on assignment onboarding.', priority: 'medium', completed: true },
];

const TaskContext = createContext<TaskContextValue | null>(null);

function getSavedTasks(): Task[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultTasks;

  try {
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Task[]) : defaultTasks;
  } catch {
    return defaultTasks;
  }
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(getSavedTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<FilterPriority>('all');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }, [tasks]);

  function addTask(taskData: NewTaskInput) {
    const title = taskData.title.trim();
    if (!title) return;

    const newTask: Task = { id: String(Date.now()), title, description: taskData.description.trim(), priority: taskData.priority, completed: false };
    setTasks([newTask, ...tasks]);
  }

  function updateTask(id: string, taskData: NewTaskInput) {
    const title = taskData.title.trim();
    if (!title) return;

    const updatedList = tasks.map((item) => (item.id === id ? { ...item, title, description: taskData.description.trim(), priority: taskData.priority } : item));
    setTasks(updatedList);
  }

  function deleteTask(id: string) {
    const remainingTasks = tasks.filter((item) => item.id !== id);
    setTasks(remainingTasks);
  }

  function toggleTask(id: string) {
    const updatedTasks = tasks.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item));
    setTasks(updatedTasks);
  }

  const counts: TaskCounts = {
    all: tasks.length,
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  };

  const filteredTasks = tasks.filter((task) => {
    const matchPriority = selectedPriority === 'all' || task.priority === selectedPriority;
    const text = searchQuery.trim().toLowerCase();
    const matchSearch = text === '' || task.title.toLowerCase().includes(text) || task.description.toLowerCase().includes(text);
    return matchPriority && matchSearch;
  });

  return (
    <TaskContext.Provider value={{ tasks, filteredTasks, searchQuery, setSearchQuery, selectedPriority, setSelectedPriority, counts, addTask, updateTask, deleteTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used inside TaskProvider');
  return ctx;
}