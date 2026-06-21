"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/redux/store";
import { fetchTasks, createTask, updateTask, deleteTask } from "@/redux/taskSlice";
import type { Task, TaskFormData } from "@/types";
import AppLayout from "@/components/layout/AppLayout";
import TaskCard from "@/components/ui/TaskCard";
import TaskForm from "@/components/ui/TaskForm";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { Plus, CheckSquare } from "lucide-react";

export default function TasksPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading } = useSelector((state: RootState) => state.tasks);
  
  const [filter, setFilter] = useState<"ALL" | "PENDING" | "COMPLETED">("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "ALL") return true;
    return task.status === filter;
  });

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: TaskFormData) => {
    if (editingTask) {
      await dispatch(updateTask({ id: editingTask.id, data }));
    } else {
      await dispatch(createTask(data));
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await dispatch(deleteTask(id));
    }
  };

  const handleToggleStatus = async (task: Task) => {
    const newStatus = task.status === "PENDING" ? "COMPLETED" : "PENDING";
    await dispatch(
      updateTask({
        id: task.id,
        data: { title: task.title, description: task.description || "", status: newStatus },
      })
    );
  };

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Your Tasks</h1>
          <p className="text-slate-400 mt-2">Manage and track your daily activities.</p>
        </div>
        <Button onClick={handleOpenCreateModal} className="shrink-0">
          <Plus className="w-5 h-5" />
          Add Task
        </Button>
      </div>

      <div className="flex items-center gap-2 mb-6 p-1 bg-slate-800/50 rounded-xl w-fit border border-slate-700/50">
        {(["ALL", "PENDING", "COMPLETED"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === f
                ? "bg-slate-700 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
            }`}
          >
            {f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {loading && tasks.length === 0 ? (
        <div className="py-20 flex justify-center">
          <Spinner size="lg" />
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="py-20 text-center border border-slate-800 border-dashed rounded-2xl bg-slate-900/30">
          <div className="mx-auto w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <CheckSquare className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">No tasks found</h3>
          <p className="text-slate-400 max-w-sm mx-auto mb-6">
            {filter === "ALL"
              ? "You haven't created any tasks yet. Click the Add Task button to get started."
              : `You have no ${filter.toLowerCase()} tasks at the moment.`}
          </p>
          {filter === "ALL" && (
            <Button onClick={handleOpenCreateModal} variant="secondary">
              Create your first task
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleOpenEditModal}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? "Edit Task" : "Create New Task"}
      >
        <TaskForm
          initialData={editingTask}
          onSubmit={handleSubmit}
          isLoading={loading}
        />
      </Modal>
    </AppLayout>
  );
}
