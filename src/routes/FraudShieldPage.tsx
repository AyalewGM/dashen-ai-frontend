import React, { useState } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { AccessDenied } from "../components/common/RouteGuards";
import { useAuth } from "../context/AuthContext";
import { useSession } from "../context/SessionContext";
import {
  AlertPayload,
  FraudAlertsResponsePayload,
  FraudScoreResponsePayload,
  TransactionEventPayload,
  getFraudAlerts,
  scoreFraud,
} from "../services/fraudApi";
import { FraudAlertsPanel } from "../fraud/FraudAlertsPanel";
import { FraudScoreForm } from "../fraud/FraudScoreForm";
import { FraudScoreResult } from "../fraud/FraudScoreResult";
import { generateDemoEvents } from "../fraud/DemoEvents";

export const FraudShieldPage: React.FC = () => {
  const auth = useAuth();
  const { sessionId } = useSession();

  const canAccess =
    auth.isAuthenticated &&
    auth.tokenType === "internal" &&
    auth.roles.some((r) => ["ROLE_RISK", "ROLE_ANALYTICS", "ROLE_EXECUTIVE"].includes(r));

  if (!canAccess) {
    return <AccessDenied />;
  }

  const [scoreResult, setScoreResult] = useState<FraudScoreResponsePayload | null>(null);
  const [scoreError, setScoreError] = useState<string | null>(null);
  const [isScoring, setIsScoring] = useState(false);

  const [eventsPayload, setEventsPayload] = useState<TransactionEventPayload[]>([]);
  const [alertsResult, setAlertsResult] = useState<FraudAlertsResponsePayload | null>(null);
  const [alertsError, setAlertsError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleScore = async (payload: { event: TransactionEventPayload }) => {
    setIsScoring(true);
    setScoreError(null);
    setScoreResult(null);
    try {
      const res = await scoreFraud(payload);
      setScoreResult(res);
    } catch (err: unknown) {
      console.error(err);
      setScoreError("Unable to score via API. Showing demo result.");
      const amount = payload.event.amount || 0;
      const channel = payload.event.channel || "mobile";
      const isHigh = amount >= 80000 || channel === "atm";
      setScoreResult({
        riskScore: isHigh ? 92 : 28,
        riskLevel: isHigh ? "high" : "low",
        reasons: isHigh
          ? ["unusually_large_amount", "suspicious_channel_mix"]
          : ["normal_activity"],
        recommendedAction: isHigh ? "hold_and_review" : "approve",
        explanation: isHigh
          ? "Demo fallback: High-risk pattern detected."
          : "Demo fallback: Activity looks normal.",
        metadata: { engine: "demo", latencyMs: 0 },
      });
    } finally {
      setIsScoring(false);
    }
  };

  const handleGenerate = async (payload: { events: TransactionEventPayload[] }) => {
    setIsGenerating(true);
    setAlertsError(null);
    setAlertsResult(null);
    try {
      const res = await getFraudAlerts(payload);
      setAlertsResult(res);
    } catch (err: unknown) {
      console.error(err);
      setAlertsError("Unable to generate alerts via API. Showing demo alerts.");
      const demoEvents = payload.events.length > 0 ? payload.events : generateDemoEvents(8);
      const suspicious = demoEvents.find((e) => e.amount >= 80000 || e.channel === "atm") || demoEvents[0];
      setAlertsResult({
        topAlerts: [
          {
            alertId: `alert-${suspicious.eventId || "demo"}`,
            severity: "high",
            summary: `High-risk ${suspicious.eventType} detected (${Math.round(
              Math.min(100, Math.max(70, suspicious.amount / 2000)),
            )}/100)`,
            supportingSignals: ["unusually_large_amount", "suspicious_channel_mix"],
            timestamp: suspicious.timestamp,
          },
        ],
        metadata: { engine: "demo", latencyMs: 0 },
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">FraudShield AI</h1>
          <p className="text-sm text-slate-600">Risk scoring and anomaly alerts (demo).</p>
        </div>
        <div className="text-xs text-slate-400">Session: {sessionId.slice(0, 8)}…</div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <ErrorBanner message={scoreError} onClose={() => setScoreError(null)} />
          <FraudScoreForm sessionId={sessionId} onScore={handleScore} isLoading={isScoring} />
          {isScoring && <LoadingSpinner />}
          {scoreResult && <FraudScoreResult result={scoreResult} />}
        </div>

        <FraudAlertsPanel
          onGenerate={handleGenerate}
          isLoading={isGenerating}
          alerts={(alertsResult?.topAlerts as AlertPayload[]) || null}
          error={alertsError}
          setError={setAlertsError}
          eventsPayload={eventsPayload}
          setEventsPayload={setEventsPayload}
          metadata={alertsResult?.metadata || null}
        />
      </div>
    </div>
  );
};
