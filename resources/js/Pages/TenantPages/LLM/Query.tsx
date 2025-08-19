import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import FieldGroup from '@/Components/Form/FieldGroup';
import Table from '@/Components/Table/Table';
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
      <div className='flex'>
        <h1 className="mb-6 text-lg text-gray-600">
          EstaTech Bot here...&nbsp;
        </h1>
        <Bot size={30} className="text-[#00648E]" />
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
      <div className="mt-6">
        <h3 className="font-semibold text-[#00648E] mb-2">Response</h3>
        {response?.message ? (
          <p>{response.message}</p>
        ) : (
          <p>No response yet. Try asking a question.</p>
        )}
      </div>

      {/* Results Table */}
      {response?.results && response.results.length > 0 && (
        <div className="mt-6">
          <Table columns={columns} rows={response.results} />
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
