'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Task } from '@/types/task';
import { useTaskActions } from '@/hooks/use-task-actions';
import LoadingSpinner from '@/components/common/loading-spinner';
import ErrorMessage from '@/components/common/error-message';
import TaskList from '@/components/task/task-list';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import TaskForm from '@/components/ui/form/task-form';
import BulkTaskForm from '@/components/ui/form/bulk-task-form';
import ErrorBoundary from '@/components/common/error-boundary';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBulkCreateModal, setShowBulkCreateModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const {
    loading,
    error,
    getTasks,
    createTask,
    createBulkTasks,
    updateTask,
    toggleTaskCompletion,
    deleteTask
  } = useTaskActions();

  // Check authentication on component mount
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Fetch tasks on component mount (only if authenticated)
  useEffect(() => {
    if (isAuthenticated) {
      const fetchTasks = async () => {
        try {
          const fetchedTasks = await getTasks();
          setTasks(fetchedTasks);
        } catch (err) {
          console.error('Error fetching tasks:', err);
        }
      };

      fetchTasks();
    }
  }, [isAuthenticated]);

  const handleToggleTask = async (id: number) => {
    try {
      const updatedTask = await toggleTaskCompletion(id);
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === id ? updatedTask : task
        )
      );
    } catch (err) {
      console.error('Error toggling task:', err);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTask(id);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const handleEditTask = (task: Task) => {
    if (task.id === 0) {
      // This is a new task, open the create modal
      setEditingTask(null);
      setShowCreateModal(true);
    } else {
      // This is an existing task, open the edit modal
      setEditingTask(task);
      setShowCreateModal(true);
    }
  };

  const handleCreateTask = async (taskData: any) => {
    try {
      if (editingTask) {
        // Update existing task
        const updatedTask = await updateTask(editingTask.id, taskData);
        setTasks(prevTasks =>
          prevTasks.map(task =>
            task.id === editingTask.id ? updatedTask : task
          )
        );
      } else {
        // Create new task
        const createdTask = await createTask(taskData);
        setTasks(prevTasks => [createdTask, ...prevTasks]);
      }
      setShowCreateModal(false);
      setEditingTask(null);
    } catch (err) {
      console.error('Error saving task:', err);
    }
  };

  const handleBulkCreateTasks = async (tasksData: any[]) => {
    try {
      // Create multiple tasks
      const createdTasks = await createBulkTasks(tasksData);
      setTasks(prevTasks => [...createdTasks, ...prevTasks]);
      setShowBulkCreateModal(false);
    } catch (err) {
      console.error('Error creating tasks:', err);
    }
  };

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <ErrorMessage message={error} />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Task Dashboard</h1>
            <p className="text-gray-400">Manage and organize your tasks efficiently</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="secondary"
              onClick={() => setShowBulkCreateModal(true)}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Bulk Create
            </Button>
            <Button
              variant="primary"
              onClick={() => setShowCreateModal(true)}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Task
            </Button>
          </div>
        </div>

        <TaskList
          tasks={tasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />

        {/* Create/Edit Task Modal */}
        <Modal
          isOpen={showCreateModal}
          onClose={() => {
            setShowCreateModal(false);
            setEditingTask(null);
          }}
          title={editingTask ? 'Edit Task' : 'Create New Task'}
        >
          <TaskForm
            task={editingTask ?? undefined}
            onSubmit={handleCreateTask}
            onCancel={() => {
              setShowCreateModal(false);
              setEditingTask(null);
            }}
          />
        </Modal>

        {/* Bulk Create Task Modal */}
        <Modal
          isOpen={showBulkCreateModal}
          onClose={() => setShowBulkCreateModal(false)}
          title="Create Multiple Tasks"
        >
          <BulkTaskForm
            onSubmit={handleBulkCreateTasks}
            onCancel={() => setShowBulkCreateModal(false)}
          />
        </Modal>
      </div>
    </ErrorBoundary>
  );
}