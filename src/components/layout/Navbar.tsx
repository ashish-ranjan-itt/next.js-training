"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, LogOut, CheckSquare } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-slate-900/80 border-b border-slate-800 backdrop-blur-xl">
      <div className="px-3 py-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start">
            <button
              onClick={toggleSidebar}
              className="inline-flex items-center p-2 text-sm text-slate-400 rounded-lg lg:hidden hover:bg-slate-800 hover:text-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-700 transition-colors"
            >
              <span className="sr-only">Open sidebar</span>
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/dashboard" className="flex items-center ml-2 md:mr-24 group">
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 mr-2 group-hover:scale-110 transition-transform">
                <CheckSquare className="w-6 h-6" />
              </div>
              <span className="self-center text-xl font-bold whitespace-nowrap text-white">
                TaskPro
              </span>
            </Link>
          </div>
          <div className="flex items-center">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-300 hidden sm:block">
                {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:block">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
