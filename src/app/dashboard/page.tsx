"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/redux/store";
import { fetchTasks } from "@/redux/taskSlice";
import { useAuth } from "@/hooks/useAuth";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import QuoteCard from "@/components/ui/QuoteCard";
import Spinner from "@/components/ui/Spinner";
import { ListTodo, CheckCircle2, Clock } from "lucide-react";
import axios from "axios";

export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();
  const { tasks, loading } = useSelector((state: RootState) => state.tasks);
  const [quote, setQuote] = useState({ content: "Loading quote...", author: "..." });

  useEffect(() => {
    dispatch(fetchTasks());
    
    // Fetch quote
    axios.get("https://api.quotable.io/random")
      .then(res => setQuote({ content: res.data.content, author: res.data.author }))
      .catch(() => setQuote({ content: "The secret of getting ahead is getting started.", author: "Mark Twain" }));
  }, [dispatch]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "COMPLETED").length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Hello, {user?.name?.split(" ")[0] || "User"} 👋
        </h1>
        <p className="text-slate-400 mt-2">
          Here is your task summary for today.
        </p>
      </div>

      {loading ? (
        <div className="py-20">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Tasks"
              value={totalTasks}
              icon={ListTodo}
              gradient="bg-gradient-to-br from-indigo-500/10 to-indigo-600/5"
              iconColor="text-indigo-400"
            />
            <StatCard
              title="Completed"
              value={completedTasks}
              icon={CheckCircle2}
              gradient="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5"
              iconColor="text-emerald-400"
            />
            <StatCard
              title="Pending"
              value={pendingTasks}
              icon={Clock}
              gradient="bg-gradient-to-br from-amber-500/10 to-amber-600/5"
              iconColor="text-amber-400"
            />
          </div>

          <div className="max-w-3xl">
            <h2 className="text-xl font-semibold text-white mb-4">Daily Motivation</h2>
            <QuoteCard content={quote.content} author={quote.author} />
          </div>
        </>
      )}
    </AppLayout>
  );
}
