import React from "react";
import { Link } from "react-router-dom";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

export const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl border bg-card">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_20%_0%,hsl(var(--primary))_0%,transparent_55%)] opacity-20" />
        <div className="grid gap-8 p-8 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">AI • ML • Analytics</Badge>
              <Badge variant="outline">Multilingual</Badge>
              <Badge variant="outline">Secure by design</Badge>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Dashen AI Platform
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              A modern assistant experience for customers and internal teams—chat, voice, notifications, and insights
              powered by secure, language-aware APIs.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild>
                <Link to="/chatbot">Try the Chatbot</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/voice-ai">Explore Voice AI</Link>
              </Button>
            </div>

            <div className="pt-2 text-xs text-muted-foreground">
              Languages: Amharic • Afaan Oromo • Somali • Tigrinya • English
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Concierge AI</CardTitle>
                <CardDescription>Fast answers for customer questions, services, and banking guidance.</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm text-muted-foreground">Chat experience with persistent history</div>
                  <Button asChild size="sm">
                    <Link to="/chatbot">Open</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Voice AI & Notifications</CardTitle>
                <CardDescription>Voice messages, transcripts, and proactive customer communications.</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm text-muted-foreground">Record → transcribe → reply → optional TTS</div>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/voice-ai">Open</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">Services we deliver</h2>
          <p className="text-sm text-muted-foreground">Core capabilities designed for Dashen’s customer and internal workflows.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="hover:-translate-y-0.5 transition-transform">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-border">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a4 4 0 01-4 4H7l-4 3V7a4 4 0 014-4h10a4 4 0 014 4z" />
                  </svg>
                </span>
                Conversational AI
              </CardTitle>
              <CardDescription>Chat UX with language-aware requests and response persistence.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:-translate-y-0.5 transition-transform">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-border">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 1v22" />
                    <path d="M8 6a4 4 0 118 0v12a4 4 0 11-8 0V6z" />
                  </svg>
                </span>
                Voice & TTS
              </CardTitle>
              <CardDescription>Record and send voice messages with transcript and spoken reply.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:-translate-y-0.5 transition-transform">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-border">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19V5" />
                    <path d="M4 19h16" />
                    <path d="M8 15l3-3 3 2 4-6" />
                  </svg>
                </span>
                Insights
              </CardTitle>
              <CardDescription>Internal KPI dashboards and customer spending insights with charts.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="rounded-2xl border bg-muted/30 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Technologies we work with</h3>
            <p className="text-sm text-muted-foreground">A pragmatic stack optimized for reliability and iteration speed.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">React</Badge>
            <Badge variant="secondary">Tailwind</Badge>
            <Badge variant="secondary">FastAPI</Badge>
            <Badge variant="secondary">PostgreSQL</Badge>
            <Badge variant="secondary">LLM APIs</Badge>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-5 md:items-stretch">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg tracking-tight">Designed for real banking workflows</CardTitle>
            <CardDescription>
              Secure access control, multilingual UX, and fast iteration—so teams can ship value quickly.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            “Our goal is to transform data into actionable insights and reduce friction for customers.
            This platform provides a foundation for conversational and analytics-driven experiences.”
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg tracking-tight">Get started</CardTitle>
            <CardDescription>Jump into the modules and explore the demos.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button asChild>
              <Link to="/chatbot">Open Chatbot</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/voice-ai">Open Voice AI</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/demo-login">Demo Login</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};
