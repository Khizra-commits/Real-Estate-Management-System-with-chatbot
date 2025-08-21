import { router } from '@inertiajs/react';
import get from 'lodash/get';

interface TableProps<T> {
  columns: {
    label: string;
    name: string;
    renderCell?: (row: T) => React.ReactNode;
  }[];
  rows: T[];
  pagination: {
    current_page: number;
    last_page: number;
    total: number;
    from: number;
    to: number;
    links: { url: string | null; label: string; active: boolean }[];
  };
}

export default function Table<T>({ columns = [], rows = [], pagination }: TableProps<T>) {
  const handlePageChange = (url: string | null) => {
    if (!url) return;
    router.get(url, {}, { preserveState: true, preserveScroll: true });
  };

  return (
    <div className="pr-10 pl-10 pt-5 pb-5">
      <div className="bg-white rounded-xl shadow border max-w mx-auto text-sm">
        <div className="overflow-x-auto rounded-t-xl">
          <table className="w-full text-left table-auto">
            <thead
              style={{ backgroundColor: 'rgb(0, 130, 190)' }}
              className="text-white uppercase text-xs tracking-wider"
            >
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.name}
                    className="px-4 py-3 border-b border-blue-200 font-semibold whitespace-nowrap"
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-4 text-center text-gray-500 border-t"
                    colSpan={columns.length}
                  >
                    No data found.
                  </td>
                </tr>
              ) : (
                rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={`border-b hover:bg-blue-50 ${
                      rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    {columns.map((column) => (
                      <td
                        key={column.name}
                        className="px-4 py-2 border-r last:border-r-0 text-gray-700 whitespace-nowrap"
                      >
                        {column.renderCell
                          ? safeRenderCell(column.renderCell, row)
                          : String(get(row, column.name, 'N/A'))}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center px-2 py-1.5 border-t bg-[#F9FBFC] text-sm text-gray-600 rounded-b-xl">
          <div className="mb-2 sm:mb-0">
            Showing {pagination.from} to {pagination.to} of {pagination.total} entries
          </div>
          <div className="flex space-x-2">
            {pagination.links.map((link, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(link.url)}
                disabled={!link.url}
                className={`px-2 py-1 rounded ${
                  link.active
                    ? 'bg-[#0082BE] text-white'
                    : 'bg-white border text-gray-700 hover:bg-gray-100'
                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            )) || null}
          </div>
        </div>
      </div>
    </div>
  );
}

// safe render helper
function safeRenderCell<T>(
  renderCell: (row: T) => React.ReactNode,
  row: T
): React.ReactNode {
  try {
    return renderCell(row);
  } catch (error) {
    console.error('Error rendering table cell:', error);
    return 'Error';
  }
}
