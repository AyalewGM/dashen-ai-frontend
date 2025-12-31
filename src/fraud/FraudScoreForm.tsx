import React, { useMemo, useState } from "react";

import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { TransactionEventPayload } from "../services/fraudApi";

interface Props {
  sessionId: string;
  onScore: (payload: { event: TransactionEventPayload }) => Promise<void>;
  isLoading: boolean;
}

const nowIso = () => new Date().toISOString();

export const FraudScoreForm: React.FC<Props> = ({ sessionId, onScore, isLoading }) => {
  const defaultEvent = useMemo<TransactionEventPayload>(
    () => ({
      eventId: crypto.randomUUID(),
      sessionId,
      timestamp: nowIso(),
      amount: 250,
      currency: "ETB",
      channel: "mobile",
      merchant: "Groceries",
      location: { country: "ET", city: "Addis Ababa" },
      device: { deviceId: "dev-1", ip: "10.0.0.1" },
      eventType: "card_payment",
    }),
    [sessionId],
  );

  const [eventType, setEventType] = useState(defaultEvent.eventType);
  const [amount, setAmount] = useState<number>(defaultEvent.amount);
  const [channel, setChannel] = useState(defaultEvent.channel);
  const [currency, setCurrency] = useState(defaultEvent.currency);
  const [merchant, setMerchant] = useState<string>(defaultEvent.merchant || "");
  const [country, setCountry] = useState<string>(defaultEvent.location?.country || "");
  const [city, setCity] = useState<string>(defaultEvent.location?.city || "");
  const [deviceId, setDeviceId] = useState<string>(defaultEvent.device?.deviceId || "");
  const [ip, setIp] = useState<string>(defaultEvent.device?.ip || "");

  const handleLoadDemo = () => {
    setEventType("transfer");
    setAmount(120000);
    setChannel("atm");
    setCurrency("ETB");
    setMerchant("");
    setCountry("ET");
    setCity("Addis Ababa");
    setDeviceId("dev-demo-2");
    setIp("203.0.113.10");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const payload: { event: TransactionEventPayload } = {
      event: {
        eventId: crypto.randomUUID(),
        sessionId,
        timestamp: nowIso(),
        amount: Number.isFinite(amount) ? amount : 0,
        currency,
        channel,
        merchant: merchant.trim() ? merchant.trim() : undefined,
        location: country.trim() || city.trim() ? { country: country.trim() || undefined, city: city.trim() || undefined } : undefined,
        device: deviceId.trim() || ip.trim() ? { deviceId: deviceId.trim() || undefined, ip: ip.trim() || undefined } : undefined,
        eventType,
      },
    };

    await onScore(payload);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Score a Transaction</h2>
          <p className="text-sm text-slate-600">Run a deterministic rules engine and get an explainable risk score.</p>
        </div>
        <button
          type="button"
          className="h-fit rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          onClick={handleLoadDemo}
          disabled={isLoading}
        >
          Load Demo
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Event type</span>
          <select
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            disabled={isLoading}
          >
            <option value="transfer">transfer</option>
            <option value="card_payment">card_payment</option>
            <option value="login">login</option>
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Amount</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            disabled={isLoading}
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Channel</span>
          <select
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            disabled={isLoading}
          >
            <option value="mobile">mobile</option>
            <option value="web">web</option>
            <option value="atm">atm</option>
            <option value="branch">branch</option>
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Currency</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            disabled={isLoading}
          />
        </label>

        <label className="grid gap-1 text-sm sm:col-span-2">
          <span className="font-medium text-slate-700">Merchant (optional)</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
            disabled={isLoading}
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Country (optional)</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            disabled={isLoading}
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">City (optional)</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={isLoading}
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Device ID (optional)</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={deviceId}
            onChange={(e) => setDeviceId(e.target.value)}
            disabled={isLoading}
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">IP (optional)</span>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            disabled={isLoading}
          />
        </label>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={isLoading}
          >
            Score Risk
          </button>

          {isLoading && <LoadingSpinner />}
        </div>
      </form>
    </div>
  );
};
