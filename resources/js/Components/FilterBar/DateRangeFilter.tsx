import React from 'react';
import TextInput from '../Form/TextInput';

interface DateRangeFilterProps {
  data: {
    from?: string;
    to?: string;
  };
  setData: (key: string, value: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
  className?: string;
}

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  data,
  setData,
  onSubmit,
  onReset,
  className = '',
}) => {
  return (
    <div className="pb-6 pl-4">
      <form onSubmit={onSubmit} className="flex flex-wrap gap-4 items-end">
        {/* Date Range Inputs */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative block bg-white rounded shadow">
            <label className="block text-sm text-gray-600">From</label>
            <TextInput
              type="date"
              name="from"
              placeholder="From"
              autoComplete="off"
              value={data.from || ''}
              onChange={(e) => setData('from', e.target.value)}
              className="border-0 placeholder:text-sm"
            />
          </div>
          <div className="relative block bg-white rounded shadow">
            <label className="block text-sm text-gray-600">To</label>
            <TextInput
              type="date"
              name="to"
              placeholder="To"
              autoComplete="off"
              value={data.to || ''}
              onChange={(e) => setData('to', e.target.value)}
              className="border-0 placeholder:text-sm"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-2 sm:mt-6">
          <button
            type="submit"
            className="bg-[#0082BE] text-white text-sm px-4 py-2 rounded hover:bg-[#005B7F] transition"
          >
            Filter
          </button>
          <button
            type="button"
            onClick={onReset}
            className="bg-gray-300 text-black text-sm px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default DateRangeFilter;
