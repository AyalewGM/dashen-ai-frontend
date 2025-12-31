import React from "react";

import { NotificationTemplatesPanel } from "../voice/NotificationTemplatesPanel";
import { VoiceAssistantPanel } from "../voice/VoiceAssistantPanel";
import { Card } from "../components/ui/card";

export const VoiceAiPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashen Voice AI</h1>
        <p className="text-sm text-muted-foreground">Voice assistant and customer notifications.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <VoiceAssistantPanel />
        </Card>
        <Card className="p-5">
          <NotificationTemplatesPanel />
        </Card>
      </div>
    </div>
  );
};
