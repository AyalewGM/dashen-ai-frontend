import React, { useMemo, useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { InternalRole, useAuth } from "../context/AuthContext";

const ROLE_OPTIONS: { value: InternalRole; label: string }[] = [
  { value: "ROLE_EXECUTIVE", label: "Executive" },
  { value: "ROLE_ANALYTICS", label: "Analytics" },
  { value: "ROLE_RISK", label: "Risk" },
  { value: "ROLE_FINANCE", label: "Finance" },
];

export const DemoLoginPage: React.FC = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = (location.state as { from?: string } | null)?.from || "/";

  const [mode, setMode] = useState<"internal" | "customer">("internal");
  const [selectedRoles, setSelectedRoles] = useState<InternalRole[]>(["ROLE_ANALYTICS"]);
  const [customerId, setCustomerId] = useState("cust-demo-001");
  const [error, setError] = useState<string | null>(null);

  const roleSet = useMemo(() => new Set(selectedRoles), [selectedRoles]);

  const toggleRole = (role: InternalRole) => {
    setSelectedRoles((prev) => {
      const next = new Set(prev);
      if (next.has(role)) next.delete(role);
      else next.add(role);
      return Array.from(next);
    });
  };

  const handleLogin = () => {
    setError(null);
    try {
      if (mode === "internal") {
        if (selectedRoles.length === 0) {
          setError("Select at least one internal role.");
          return;
        }
        auth.loginInternal(selectedRoles);
        navigate(redirectTo);
        return;
      }

      if (!customerId.trim()) {
        setError("Enter a customer id.");
        return;
      }

      auth.loginCustomer(customerId.trim());
      navigate(redirectTo);
    } catch (e) {
      console.error(e);
      setError("Unable to login right now.");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Demo Login</h1>
        <p className="mt-1 text-sm text-slate-600">
          Use this to simulate internal staff vs customer access. This is demo-only (no real auth).
        </p>
      </div>

      <ErrorBanner message={error} onClose={() => setError(null)} />

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("internal")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              mode === "internal" ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            Internal
          </button>
          <button
            type="button"
            onClick={() => setMode("customer")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              mode === "customer" ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            Customer
          </button>
        </div>

        {mode === "internal" ? (
          <div className="mt-4 space-y-3">
            <div className="text-sm font-medium text-slate-700">Select roles</div>
            <div className="flex flex-wrap gap-2">
              {ROLE_OPTIONS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => toggleRole(r.value)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                    roleSet.has(r.value)
                      ? "bg-blue-600 text-white ring-blue-600"
                      : "bg-white text-slate-700 ring-slate-200"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            <label className="block text-sm font-medium text-slate-700">Customer Id</label>
            <input
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
            />
            <p className="text-xs text-slate-500">For UI display only. Backend scopes by token customerId.</p>
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleLogin}
            className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          >
            Sign in
          </button>
          {auth.isAuthenticated && (
            <button
              type="button"
              onClick={() => auth.logout()}
              className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              Sign out
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
