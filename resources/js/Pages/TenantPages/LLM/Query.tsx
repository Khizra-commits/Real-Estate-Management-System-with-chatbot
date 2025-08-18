import React from 'react';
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
  };
}

const LLMQuery = ({ response }: QueryProps) => {
  const { data, setData, post, processing, reset } = useForm({
    prompt: '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('llm.query.run'), {
      onSuccess: () => reset(),
    });
  };

  // Build columns dynamically from results
  const columns =
    response?.results && response.results.length > 0
      ? Object.keys(response.results[0]).map((key) => ({
          label: key,
          name: key,
        }))
      : [];

  return (
    <div>
      <div>
        <h1 className="mb-6 flex items-center text-sm text-gray-600">
          Ask EstaTech Bot &nbsp;
          <Bot size={30} className='text-[#00648E]' />
        </h1>
      </div>

      <form onSubmit={submit}>
        <div className="w-full max-w-2xl mx-auto">
        <div className="relative">
          <FieldGroup
            name="prompt"
            label="Ask your question"
          >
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
            <LoadingButton loading={processing} type="submit" className="bg-[#0082BE] text-white py-2 px-4 rounded-lg">
              Ask
            </LoadingButton>
          </div>
        </div>
      </div>
      </form>

      {/* Results Table */}
      {response?.results && response.results.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-[#00648E] mb-2">
            Results ({response.results.length})
          </h3>
          <Table columns={columns} rows={response.results} />
        </div>
      )}

      {/* Error */}
      {response?.error && (
        <div className="mt-4 text-red-600 text-sm">{response.error}</div>
      )}

       {/* SQL Display */}
      {/* {response?.sql && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow border">
          <h3 className="font-semibold text-[#00648E] mb-2">Generated SQL</h3>
          <pre className="text-sm">{response.sql}</pre>
        </div>
      )} */}

    </div>
  );
};

LLMQuery.layout = (page: React.ReactNode) => (
  <MainLayout title="Ask EstaTech" children={page} />
);

export default LLMQuery;
