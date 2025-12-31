import React, { createContext, useContext } from "react";

import { useSessionId } from "../hooks/useSessionId";

interface SessionContextValue {
  sessionId: string;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sessionId = useSessionId();

  return <SessionContext.Provider value={{ sessionId }}>{children}</SessionContext.Provider>;
};

export const useSession = (): SessionContextValue => {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return ctx;
};
