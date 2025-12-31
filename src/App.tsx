import React from "react";
import { Route, Routes } from "react-router-dom";

import { PageShell } from "./components/layout/PageShell";
import { CustomerInsightsRoute, InternalInsightsRoute } from "./components/common/RouteGuards";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { SessionProvider } from "./context/SessionContext";
import { DashboardPage } from "./routes/DashboardPage";
import { ChatbotPage } from "./routes/ChatbotPage";
import { VoiceAiPage } from "./routes/VoiceAiPage";
import { FraudShieldPage } from "./routes/FraudShieldPage";
import { DemoLoginPage } from "./routes/DemoLoginPage";
import { InternalInsightsPage } from "./routes/InternalInsightsPage";
import { MyMoneyInsightsPage } from "./routes/MyMoneyInsightsPage";

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <SessionProvider>
          <PageShell>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/demo-login" element={<DemoLoginPage />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
              <Route path="/voice-ai" element={<VoiceAiPage />} />
              <Route path="/fraudshield" element={<FraudShieldPage />} />

              <Route
                path="/insights-internal"
                element={
                  <InternalInsightsRoute>
                    <InternalInsightsPage />
                  </InternalInsightsRoute>
                }
              />

              <Route
                path="/my-insights"
                element={
                  <CustomerInsightsRoute>
                    <MyMoneyInsightsPage />
                  </CustomerInsightsRoute>
                }
              />
            </Routes>
          </PageShell>
        </SessionProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
