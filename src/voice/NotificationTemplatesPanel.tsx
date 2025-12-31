import React, { useEffect, useMemo, useState } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { Button } from "../components/ui/button";
import { Select } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import {
  getNotificationTemplates,
  NotificationTemplate,
  sendNotification,
} from "../services/voiceApi";

type Channel = "sms" | "ivr" | "push";

const mockTemplates: NotificationTemplate[] = [
  {
    id: "demo-low-balance",
    title: "Low balance alert",
    body: "Your account balance is low. Please top up to avoid service interruptions.",
  },
  {
    id: "demo-payment-reminder",
    title: "Payment reminder",
    body: "Reminder: your upcoming payment is due soon. Please ensure sufficient funds are available.",
  },
  {
    id: "demo-security-tip",
    title: "Security tip",
    body: "Security tip: Never share your PIN or OTP with anyone, including bank staff.",
  },
];

export const NotificationTemplatesPanel: React.FC = () => {
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
  const [messageBody, setMessageBody] = useState<string>("");
  const [channel, setChannel] = useState<Channel>("sms");
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const selectedTemplate = useMemo(
    () => templates.find((t) => t.id === selectedTemplateId) || null,
    [templates, selectedTemplateId],
  );

  const loadTemplates = async () => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const data = await getNotificationTemplates();
      const list = Array.isArray(data) ? data : [];
      setTemplates(list);
      if (list.length > 0) {
        setSelectedTemplateId(list[0].id);
        setMessageBody(list[0].body);
      }
    } catch (e) {
      console.error(e);
      setError("Unable to load templates from the API. Using demo templates instead.");
      setTemplates(mockTemplates);
      setSelectedTemplateId(mockTemplates[0].id);
      setMessageBody(mockTemplates[0].body);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTemplates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedTemplate) {
      setMessageBody(selectedTemplate.body);
    }
  }, [selectedTemplate]);

  const doSend = async () => {
    if (!selectedTemplateId) return;
    setIsSending(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await sendNotification({
        templateId: selectedTemplateId,
        channel,
        previewOnly: true,
      });
      const msg = res.message || "Notification sent (preview).";
      setSuccess(msg);
    } catch (e) {
      console.error(e);
      setError("Unable to send notification right now. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const loadDemo = () => {
    setError(null);
    setSuccess("Loaded demo templates.");
    setTemplates(mockTemplates);
    setSelectedTemplateId(mockTemplates[0].id);
    setMessageBody(mockTemplates[0].body);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">Notification Templates</h2>
          <p className="text-sm text-muted-foreground">
            Preview and simulate sending customer notifications.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={loadTemplates} disabled={isLoading}>
            Refresh
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={loadDemo}>
            Load Demo Template
          </Button>
        </div>
      </div>

      <ErrorBanner message={error} onClose={() => setError(null)} />
      {success && (
        <div className="rounded-lg border border-border bg-muted px-3 py-2 text-sm text-foreground">
          {success}
        </div>
      )}

      <div className="grid gap-3">
        <label className="grid gap-1">
          <span className="text-xs font-medium text-muted-foreground">Template</span>
          <Select
            value={selectedTemplateId}
            onChange={(e) => setSelectedTemplateId(e.target.value)}
            disabled={isLoading || templates.length === 0}
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </Select>
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-muted-foreground">Message preview (editable)</span>
          <Textarea
            className="min-h-[140px] resize-y"
            value={messageBody}
            onChange={(e) => setMessageBody(e.target.value)}
          />
          <div className="text-xs text-muted-foreground">
            Demo note: this preview does not affect the backend send payload.
          </div>
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-muted-foreground">Channel</span>
          <Select
            value={channel}
            onChange={(e) => setChannel(e.target.value as Channel)}
          >
            <option value="sms">SMS</option>
            <option value="ivr">IVR</option>
            <option value="push">Push</option>
          </Select>
        </label>

        <Button type="button" onClick={doSend} disabled={isSending || !selectedTemplateId}>
          {isSending ? "Sending…" : "Simulate Send"}
        </Button>
      </div>
    </div>
  );
};
