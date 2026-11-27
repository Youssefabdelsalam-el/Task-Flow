export type Priority = 'high' | 'medium' | 'low';
export type FilterPriority = 'all' | Priority;

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
}

export interface NewTaskInput {
  title: string;
  description: string;
  priority: Priority;
}

export interface TaskCounts {
  all: number;
  high: number;
  medium: number;
  low: number;
}

export interface TaskContextValue {
  tasks: Task[];
  filteredTasks: Task[];
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedPriority: FilterPriority;
  setSelectedPriority: (value: FilterPriority) => void;
  counts: TaskCounts;
  addTask: (taskData: NewTaskInput) => void;
  updateTask: (id: string, taskData: NewTaskInput) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
}