import React from "react";

import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

export const AccessDenied: React.FC<{ title?: string; message?: string }> = ({
  title = "Access denied",
  message = "This page is restricted. Please sign in with the right account type.",
}) => {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <p className="text-sm text-slate-600">{message}</p>
      <a
        href="/demo-login"
        className="inline-flex rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
      >
        Go to Demo Login
      </a>
    </div>
  );
};

const hasAnyRole = (roles: string[], allowed: Set<string>) => roles.some((r) => allowed.has(r));

export const InternalInsightsRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useAuth();
  const location = useLocation();

  const allowed = new Set(["ROLE_EXECUTIVE", "ROLE_ANALYTICS", "ROLE_FINANCE", "ROLE_RISK"]);

  if (!auth.isAuthenticated) {
    return <Navigate to="/demo-login" state={{ from: location.pathname }} replace />;
  }

  if (auth.tokenType !== "internal" || !hasAnyRole(auth.roles, allowed)) {
    return <AccessDenied />;
  }

  return <>{children}</>;
};

export const CustomerInsightsRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useAuth();
  const location = useLocation();

  if (!auth.isAuthenticated) {
    return <Navigate to="/demo-login" state={{ from: location.pathname }} replace />;
  }

  if (auth.tokenType !== "customer") {
    return <AccessDenied />;
  }

  return <>{children}</>;
};
