"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskFormValues } from "@/schemas/task.schema";
import Input from "./Input";
import Button from "./Button";
import type { Task } from "@/types";

interface TaskFormProps {
  onSubmit: (data: TaskFormValues) => void;
  initialData?: Task | null;
  isLoading?: boolean;
}

export default function TaskForm({
  onSubmit,
  initialData,
  isLoading = false,
}: TaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      status: initialData?.status || "PENDING",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Title"
        placeholder="Enter task title"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="space-y-1.5">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-300"
        >
          Description
        </label>
        <textarea
          id="description"
          placeholder="Enter task description (optional)"
          rows={3}
          className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder-slate-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-slate-600 resize-none"
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-rose-400">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="status"
          className="block text-sm font-medium text-slate-300"
        >
          Status
        </label>
        <select
          id="status"
          className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-slate-600 cursor-pointer"
          {...register("status")}
        >
          <option value="PENDING" className="bg-slate-800">
            Pending
          </option>
          <option value="COMPLETED" className="bg-slate-800">
            Completed
          </option>
        </select>
        {errors.status && (
          <p className="text-sm text-rose-400">{errors.status.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" isLoading={isLoading}>
          {initialData ? "Update Task" : "Create Task"}
        </Button>
      </div>
    </form>
  );
}
