import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import FieldGroup from '@/Components/Form/FieldGroup';
import { Bot } from 'lucide-react';

interface QueryProps {
  response?: {
    ok: boolean;
    model: string;
    sql: string;
    results: any[];
    error?: string;
    count?: number;
    message?: string;
    prompt?: string;
  };
}

const LLMQuery = ({ response }: QueryProps) => {
  const { data, setData, post, processing, reset } = useForm({
    prompt: response?.prompt || '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('llm.query.run'), {
      onSuccess: () => reset(),
    });
  };

  // Build table columns dynamically
  const columns =
    response?.results && response.results.length > 0
      ? Object.keys(response.results[0]).map((key) => ({
          label: key,
          name: key,
        }))
      : [];
  const [prompt, setPrompt] = useState(route().params.search || "");

  // Infer user intent from prompt
  const intent = response?.prompt
    ? (() => {
        const p = response.prompt.toLowerCase();
        if (p.startsWith("how many") || p.includes("count")) return "count";
        if (p.startsWith("show") || p.startsWith("list") || p.startsWith("give me")) return "show";
        return "other";
      })()
    : "other";

  return (

    <div>
  <div className="flex items-center gap-2 mb-6">
    <h1 className="text-xl font-bold text-gray-700">
      EstaTech Bot
    </h1>
    <Bot size={28} className="text-[#00648E]" />
  </div>

  {/* Form */}
  <form onSubmit={submit}>
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <FieldGroup name="prompt" label="Ask your question">
          <input
            type="text"
            name="prompt"
            value={data.prompt}
            onChange={(e) => setData('prompt', e.target.value)}
            placeholder="here..."
            className="w-full pl-4 pr-24 py-3 rounded-xl shadow-sm border border-gray-300 focus:border-[#0082BE] focus:ring-[#0082BE] outline-none"
          />
        </FieldGroup>
        <div className="absolute right-0 top-5">
          <LoadingButton
            loading={processing}
            type="submit"
            className="bg-[#0082BE] text-white py-2 px-4 rounded-lg"
          >
            Ask
          </LoadingButton>
        </div>
      </div>
    </div>
  </form>

  {/* Response Summary */}
  <div className="mt-8 p-5 rounded-2xl bg-white shadow-sm border border-gray-100">
    <h3 className="font-semibold text-[#00648E] mb-2">Response</h3>
    {response?.message ? (
      <p className="text-gray-700">{response.message}</p>
    ) : (
      <p className="text-gray-400">No response yet. Try asking a question.</p>
    )}
  </div>

  {/* Results Table */}
  {response?.results && response.results.length > 0 && (
    <div className="mt-8 ml-8 mr-8 mb-5 overflow-x-auto rounded-2xl border border-gray-200 shadow-lg">
      <table className="min-w-full text-sm">
        <thead className="bg-gradient-to-r from-blue-50 to-blue-100 text-gray-700">
          <tr>
            {Object.keys(response.results[0]).map((key) => (
              <th
                key={key}
                className="px-5 py-3 text-left font-semibold tracking-wide uppercase text-xs"
              >
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {response.results.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-blue-50/60 transition"
            >
              {Object.keys(row).map((col) => {
                const value = row[col];
                return (
                  <td key={col} className="px-5 py-3 text-gray-700">
                    {typeof value === "boolean" ? (
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                          value
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            value ? "bg-green-500" : "bg-red-500"
                          }`}
                        />
                        {value ? "Yes" : "No"}
                      </span>
                    ) : typeof value === "number" ? (
                      <span className="text-blue-700 font-semibold">
                        {value}
                      </span>
                    ) : (
                      <span
                        className="truncate max-w-[200px] inline-block"
                        title={String(value)}
                      >
                        {String(value)}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}

  {/* Error */}
  {response?.error && (
    <div className="mt-4 text-red-600 text-sm">{response.error}</div>
  )}
</div>
  );
};

LLMQuery.layout = (page: React.ReactNode) => (
  <MainLayout title="Ask EstaTech" children={page} />
);

export default LLMQuery;
