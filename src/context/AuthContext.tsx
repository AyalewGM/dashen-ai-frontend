import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type TokenType = "internal" | "customer";
export type InternalRole = "ROLE_EXECUTIVE" | "ROLE_ANALYTICS" | "ROLE_RISK" | "ROLE_FINANCE";

export interface AuthState {
  isAuthenticated: boolean;
  tokenType: TokenType | null;
  roles: InternalRole[];
  customerId: string | null;
  accessToken: string | null;
}

interface AuthContextValue extends AuthState {
  loginInternal: (roles: InternalRole[]) => void;
  loginCustomer: (customerId: string) => void;
  logout: () => void;
}

const STORAGE_KEY = "dashen_auth_state_v1";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const buildAccessToken = (state: Pick<AuthState, "tokenType" | "roles" | "customerId">): string => {
  // Backend demo mode accepts JSON as the bearer token.
  if (state.tokenType === "internal") {
    return JSON.stringify({
      tokenType: "internal",
      userId: "demo-internal-user",
      roles: state.roles,
    });
  }

  return JSON.stringify({
    tokenType: "customer",
    customerId: state.customerId || "demo-customer",
  });
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    tokenType: null,
    roles: [],
    customerId: null,
    accessToken: null,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as AuthState;
      if (!parsed?.accessToken || !parsed?.tokenType) return;
      setState({
        isAuthenticated: true,
        tokenType: parsed.tokenType,
        roles: parsed.roles || [],
        customerId: parsed.customerId || null,
        accessToken: parsed.accessToken,
      });
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      if (!state.isAuthenticated) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const value: AuthContextValue = useMemo(
    () => ({
      ...state,
      loginInternal: (roles: InternalRole[]) => {
        const accessToken = buildAccessToken({ tokenType: "internal", roles, customerId: null });
        setState({
          isAuthenticated: true,
          tokenType: "internal",
          roles,
          customerId: null,
          accessToken,
        });
      },
      loginCustomer: (customerId: string) => {
        const accessToken = buildAccessToken({ tokenType: "customer", roles: [], customerId });
        setState({
          isAuthenticated: true,
          tokenType: "customer",
          roles: [],
          customerId,
          accessToken,
        });
      },
      logout: () => {
        setState({
          isAuthenticated: false,
          tokenType: null,
          roles: [],
          customerId: null,
          accessToken: null,
        });
      },
    }),
    [state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
