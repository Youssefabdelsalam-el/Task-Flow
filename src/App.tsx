import HeaderStats from './components/HeaderStats';
import Search from './components/Search';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskProvider } from './context/TaskContext';

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-[#FAF8FF] text-slate-900 pb-16">
        <HeaderStats />
        <main className="max-w-6xl mx-auto px-6 mt-7 space-y-7">
          <TaskForm />
          <Search />
          <TaskList />
        </main>
      </div>
    </TaskProvider>
  );
}