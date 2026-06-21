"use client";

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/redux/store";
import {
  login as loginAction,
  logout as logoutAction,
  fetchCurrentUser,
} from "@/redux/authSlice";
import type { LoginRequest } from "@/types";
import { useCallback } from "react";

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated, loading } = useSelector(
    (state: RootState) => state.auth
  );

  const login = useCallback(
    (credentials: LoginRequest) => dispatch(loginAction(credentials)),
    [dispatch]
  );

  const logout = useCallback(
    () => dispatch(logoutAction()),
    [dispatch]
  );

  const checkAuth = useCallback(
    () => dispatch(fetchCurrentUser()),
    [dispatch]
  );

  return {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    checkAuth,
  };
}
