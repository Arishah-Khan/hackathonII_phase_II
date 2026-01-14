import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface TaskCardProps {
  task: import('@/types/task').Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: import('@/types/task').Task) => void;
  className?: string;
}

const TaskCard: React.FC<TaskCardProps> = ({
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
    <Card className={`p-5 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-grow">
          {/* Checkbox */}
          <button
            onClick={handleToggle}
            className={`
              mt-0.5 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center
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

          <div className="min-w-0 flex-grow">
            <h3
              className={`
                font-medium text-lg mb-1
                ${task.completed ? 'line-through text-gray-500' : 'text-white'}
              `}
            >
              {task.title}
            </h3>

            {task.description && (
              <p className={`${task.completed ? 'text-gray-600' : 'text-gray-400'} text-sm mb-3`}>
                {task.description}
              </p>
            )}

            <div className="text-xs text-gray-500">
              {new Date(task.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="flex space-x-2 ml-2">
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

export default TaskCard;