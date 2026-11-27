import { useTasks } from '../context/TaskContext';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const { filteredTasks } = useTasks();

  if (filteredTasks.length === 0) {
    return <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center text-slate-400 text-base">No tasks found</div>;
  }

  return (
    <section className="space-y-4">
      {filteredTasks.map((task) => <TaskItem key={task.id} task={task} />)}
    </section>
  );
}