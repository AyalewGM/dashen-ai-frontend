import React from "react";
import { Link, NavLink } from "react-router-dom";

import { LanguageSelector } from "../common/LanguageSelector";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
    isActive
      ? "bg-primary text-primary-foreground"
      : "text-foreground/80 hover:bg-accent hover:text-accent-foreground"
  }`;

export const Navbar: React.FC = () => {
  const auth = useAuth();
  const theme = useTheme();

  const canSeeInternalInsights =
    auth.isAuthenticated &&
    auth.tokenType === "internal" &&
    auth.roles.some((r) => ["ROLE_EXECUTIVE", "ROLE_ANALYTICS", "ROLE_FINANCE", "ROLE_RISK"].includes(r));

  const canSeeCustomerInsights = auth.isAuthenticated && auth.tokenType === "customer";

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link to="/" className="text-lg font-semibold tracking-tight text-foreground">
          Dashen AI Platform
        </Link>
        <nav className="flex flex-1 flex-wrap items-center justify-end gap-2">
          <NavLink to="/" className={navLinkClass} end>
            Dashboard
          </NavLink>
          <NavLink to="/chatbot" className={navLinkClass}>
            Chatbot
          </NavLink>
          <NavLink to="/voice-ai" className={navLinkClass}>
            Voice AI
          </NavLink>
          <NavLink to="/fraudshield" className={navLinkClass}>
            FraudShield
          </NavLink>

          {canSeeInternalInsights && (
            <NavLink to="/insights-internal" className={navLinkClass}>
              Internal Insights
            </NavLink>
          )}

          {canSeeCustomerInsights && (
            <NavLink to="/my-insights" className={navLinkClass}>
              My Money Insights
            </NavLink>
          )}

          <div className="ml-2 hidden items-center gap-2 md:flex">
            {auth.isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="capitalize">
                  {auth.tokenType === "internal" ? "Internal" : "Customer"}
                </Badge>
                {auth.tokenType === "internal" && auth.roles.length > 0 && (
                  <span className="text-xs text-muted-foreground">{auth.roles.join(", ")}</span>
                )}
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">Not signed in</span>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => theme.toggle()}
            aria-label="Toggle theme"
            title={theme.resolvedTheme === "dark" ? "Switch to light" : "Switch to dark"}
          >
            {theme.resolvedTheme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 109.8 9.8z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
          </Button>

          <div className="ml-1">
            {auth.isAuthenticated ? (
              <Button type="button" variant="outline" size="sm" onClick={() => auth.logout()}>
                Logout
              </Button>
            ) : (
              <NavLink to="/demo-login" className={navLinkClass}>
                Demo Login
              </NavLink>
            )}
          </div>
        </nav>

        <div className="flex flex-shrink-0 items-center">
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};
