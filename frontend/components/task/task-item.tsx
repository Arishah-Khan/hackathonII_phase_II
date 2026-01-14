import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface TaskItemProps {
  task: import('@/types/task').Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: import('@/types/task').Task) => void;
  className?: string;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
  onEdit,
  className = ''
}) => {
  const handleToggle = () => {
    onToggle(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  const handleEdit = () => {
    onEdit(task);
  };

  return (
    <Card className={`p-4 ${className} ${task.completed ? 'bg-gray-800/50' : 'bg-gray-900/50'}`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={`
            mt-1 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center
            ${task.completed
              ? 'bg-cyan-500 border-cyan-500'
              : 'border-gray-600 hover:border-cyan-500'
            }
            focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900
          `}
          aria-checked={task.completed}
          role="checkbox"
        >
          {task.completed && (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>

        {/* Task Content */}
        <div className="flex-grow min-w-0">
          <h3
            className={`
              font-medium text-white truncate
              ${task.completed ? 'line-through text-gray-500' : 'text-white'}
            `}
          >
            {task.title}
          </h3>

          {task.description && (
            <p
              className={`
                text-sm mt-1 overflow-hidden overflow-ellipsis
                ${task.completed ? 'text-gray-600' : 'text-gray-400'}
              `}
            >
              {task.description}
            </p>
          )}

          <div className="mt-2 text-xs text-gray-500">
            {new Date(task.created_at).toLocaleDateString()}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEdit}
            className="text-gray-400 hover:text-white hover:bg-gray-700"
            aria-label="Edit task"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            className="text-gray-400 hover:text-red-400 hover:bg-red-900/20"
            aria-label="Delete task"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskItem;