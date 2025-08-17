import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import FieldGroup from '@/Components/Form/FieldGroup';

const LLMQuery = () => {
  const { data, setData, post, processing, reset } = useForm({
    prompt: '',
  });

  const [sql, setSql] = useState<string | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

 const submit = (e: React.FormEvent) => {
       e.preventDefault();
       post(route('llm.query.run'), {
         onSuccess: () => reset(),
       });
     };

  return (
    <div>
      <div>
        <h1 className="mb-6 text-xl font-bold text-[#00648E]">
          Ask EstaTech
        </h1>
      </div>

      <div className="max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
        <form onSubmit={submit}>
          <div className="grid gap-4 p-6 lg:grid-cols-1">
            <FieldGroup label="Your Question *" name="prompt">
              <textarea
                name="prompt"
                required
                value={data.prompt}
                onChange={(e) => setData('prompt', e.target.value)}
                className="w-full p-3 border rounded"
                rows={3}
                placeholder="e.g. Show me top 5 customers by revenue in 2024"
              />
            </FieldGroup>

            {error && (
              <div className="text-red-600 text-sm">{error}</div>
            )}

            {results.length > 0 && (
              <div className="lg:col-span-1">
                <h3 className="font-semibold mb-2">Results ({results.length})</h3>
                <div className="overflow-auto border rounded">
                  <table className="min-w-full bg-white">
                    <thead>
                      <tr>
                        {Object.keys(results[0]).map((k) => (
                          <th key={k} className="px-4 py-2 text-left border">{k}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((row, idx) => (
                        <tr key={idx}>
                          {Object.values(row).map((v, i) => (
                            <td key={i} className="px-4 py-2 border">{String(v)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {!sql && !error && results.length === 0 && (
              <div className="text-gray-500 text-sm">Ask me anything.</div>
            )}
          </div>

          <div className="flex items-center justify-end px-6 py-2 bg-gray-50 border-t border-gray-200">
            <LoadingButton loading={processing} type="submit" className="btn-indigo">
              Ask
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>
  );
};

LLMQuery.layout = (page: React.ReactNode) => (
  <MainLayout title="Ask EstaTech" children={page} />
);

export default LLMQuery;
