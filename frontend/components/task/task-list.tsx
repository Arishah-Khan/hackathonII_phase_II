import React, { useState } from 'react';
import TaskItem from '@/components/task/task-item';
import TaskCard from '@/components/task/task-card';
import EmptyState from '@/components/common/empty-state';
import { Task } from '@/types/task';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
  viewMode?: 'list' | 'card';
  className?: string;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggle,
  onDelete,
  onEdit,
  viewMode = 'list',
  className = ''
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Separate completed and active tasks for display
  const completedTasks = tasks.filter(task => task.completed);
  const activeTasks = tasks.filter(task => !task.completed);

  const hasTasks = tasks.length > 0;
  const hasCompletedTasks = completedTasks.length > 0;
  const hasActiveTasks = activeTasks.length > 0;

  const TaskComponent = viewMode === 'card' ? TaskCard : TaskItem;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Filter Controls */}
      {hasTasks && (
        <div className="flex justify-end mb-4">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              className={`px-3 py-1.5 text-xs font-medium rounded-l ${
                filter === 'all'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              type="button"
              className={`px-3 py-1.5 text-xs font-medium ${
                filter === 'active'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              type="button"
              className={`px-3 py-1.5 text-xs font-medium rounded-r ${
                filter === 'completed'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>
      )}

      {/* Active Tasks */}
      {filter !== 'completed' && hasActiveTasks && (
        <div className="space-y-2">
          {activeTasks.map(task => (
            <TaskComponent
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}

      {/* Completed Tasks */}
      {filter !== 'active' && hasCompletedTasks && (
        <div className="space-y-2">
          <div className="text-sm text-gray-500 border-t border-gray-700 pt-3 mt-4">
            Completed ({completedTasks.length})
          </div>
          {completedTasks.map(task => (
            <TaskComponent
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!hasTasks && (
        <EmptyState
          title="No tasks yet"
          description="Get started by creating your first task."
          action={{
            text: 'Create Task',
            onClick: () => onEdit({ id: 0, title: '', completed: false, created_at: new Date().toISOString(), user_id: '1' } as Task)
          }}
        />
      )}

      {/* Filtered Empty State */}
      {hasTasks && filteredTasks.length === 0 && (
        <EmptyState
          title="No tasks found"
          description={`You have no ${filter} tasks.`}
        />
      )}
    </div>
  );
};

export default TaskList;