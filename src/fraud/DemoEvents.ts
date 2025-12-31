import { TransactionEventPayload } from "../services/fraudApi";

const nowIso = () => new Date().toISOString();

const minutesAgoIso = (minutesAgo: number) => new Date(Date.now() - minutesAgo * 60_000).toISOString();

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const pick = <T,>(arr: T[]): T => arr[randInt(0, arr.length - 1)];

type EventType = "transfer" | "card_payment" | "login";

type Channel = "mobile" | "web" | "atm" | "branch";

export const generateDemoEvents = (count = 8): TransactionEventPayload[] => {
  const safeCount = Math.min(Math.max(count, 6), 10);

  const baseCustomer = "cust_demo";
  const baseSession = "demo";

  const events: TransactionEventPayload[] = [];

  // Seed with a few normal events
  for (let i = 0; i < safeCount - 2; i += 1) {
    const eventType: EventType = pick(["transfer", "card_payment", "login"]);
    const channel: Channel = pick(["mobile", "web", "branch"]);
    const amount = eventType === "login" ? 0 : randInt(50, 1200);

    events.push({
      eventId: `evt-${crypto.randomUUID()}`,
      sessionId: baseSession,
      customerId: baseCustomer,
      timestamp: minutesAgoIso(60 - i * 5),
      amount,
      currency: "ETB",
      channel,
      merchant: eventType === "card_payment" ? pick(["Groceries", "Fuel", "Pharmacy", "Restaurant"]) : undefined,
      location: { country: "ET", city: pick(["Addis Ababa", "Adama", "Bahir Dar"]) },
      device: { deviceId: `dev-${randInt(1, 3)}`, ip: `10.0.0.${randInt(2, 200)}` },
      eventType,
    });
  }

  // Add suspicious patterns
  // 1) large ATM transfer
  events.push({
    eventId: `evt-${crypto.randomUUID()}`,
    sessionId: baseSession,
    customerId: baseCustomer,
    timestamp: minutesAgoIso(2),
    amount: randInt(80_000, 150_000),
    currency: "ETB",
    channel: "atm",
    merchant: null,
    location: { country: "ET", city: "Addis Ababa" },
    device: { deviceId: "dev-suspicious", ip: "203.0.113.10" },
    eventType: "transfer",
  });

  // 2) login then transfer spike
  events.push({
    eventId: `evt-${crypto.randomUUID()}`,
    sessionId: baseSession,
    customerId: baseCustomer,
    timestamp: nowIso(),
    amount: 0,
    currency: "ETB",
    channel: "web",
    merchant: null,
    location: { country: "ET", city: "Addis Ababa" },
    device: { deviceId: "dev-suspicious", ip: "203.0.113.10" },
    eventType: "login",
  });

  return events;
};
