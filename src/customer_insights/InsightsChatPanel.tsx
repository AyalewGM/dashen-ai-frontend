import React, { useMemo, useState } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { SimpleBarChart, SimpleLineChart } from "../components/common/SimpleCharts";
import {
  CustomerInsightsQueryResponse,
  queryInsights,
} from "../services/insightsCustomerApi";

const suggestedPrompts = [
  "Show me my spending trend",
  "How can I save money?",
  "How much did I pay for water and electricity this month?",
];

export const InsightsChatPanel: React.FC = () => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<CustomerInsightsQueryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const timeRange = useMemo(() => {
    const end = new Date();
    const start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
  }, []);

  const submit = async () => {
    setIsLoading(true);
    setError(null);
    setResponse(null);
    try {
      const res = await queryInsights({
        question,
        timeRange,
      });
      setResponse(res);
    } catch (e) {
      console.error(e);
      setError("Unable to fetch insights right now.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-slate-900">Ask about your money</h3>
      <p className="mt-1 text-xs text-slate-500">
        Example: “Show me my spending trend”, “How can I save money?”, “How much did I pay for water this month?”
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        {suggestedPrompts.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setQuestion(p)}
            className="rounded-full bg-slate-50 px-3 py-1 text-xs text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
          >
            {p}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type your question..."
        />
        <button
          type="button"
          onClick={submit}
          disabled={!question.trim() || isLoading}
          className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          Ask
        </button>
      </div>

      <div className="mt-3">
        <ErrorBanner message={error} onClose={() => setError(null)} />
        {isLoading && <LoadingSpinner />}

        {response && (
          <div className="space-y-3">
            <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-700 ring-1 ring-slate-200">
              {response.answerText}
            </div>

            {response.chartData && response.chartData.series?.[0] && (
              <div>
                {response.chartData.labels.length <= 12 ? (
                  <SimpleLineChart labels={response.chartData.labels} data={response.chartData.series[0].data} />
                ) : (
                  <SimpleBarChart labels={response.chartData.labels} data={response.chartData.series[0].data} />
                )}
              </div>
            )}

            {response.tableData && response.tableData.length > 0 && (
              <div className="overflow-x-auto rounded-md ring-1 ring-slate-200">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      {Object.keys(response.tableData[0]).map((k) => (
                        <th key={k} className="px-3 py-2 font-medium">
                          {k}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {response.tableData.map((row, idx) => (
                      <tr key={idx} className="border-t border-slate-200">
                        {Object.keys(response.tableData![0]).map((k) => (
                          <td key={k} className="px-3 py-2 text-slate-700">
                            {String((row as any)[k])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
