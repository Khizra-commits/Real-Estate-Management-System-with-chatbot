import { useState } from 'react';
import get from 'lodash/get';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TableColumn<T> {
  label: string;
  name: keyof T | string;
  renderCell?: (row: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
}

export default function Table<T>({ columns = [], rows = [] }: TableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 8;

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = rows.slice(indexOfFirstRecord, indexOfLastRecord);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <div className="p-4">
      <div className="bg-white rounded-xl shadow border max-w mx-auto text-sm">
        <div className="overflow-x-auto rounded-t-xl">
          <table className="w-full text-left table-auto">
          <thead style={{ backgroundColor: 'rgb(0, 130, 190)' }} className="text-white uppercase text-xs tracking-wider">
          <tr>
                {columns.map((column) => (
                  <th
                    key={String(column.name)}
                    className="px-4 py-3 border-b border-blue-200 font-semibold whitespace-nowrap"
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentRecords.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-4 text-center text-gray-500 border-t"
                    colSpan={columns.length}
                  >
                    No data found.
                  </td>
                </tr>
              ) : (
                currentRecords.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={`border-b hover:bg-blue-50 ${
                      rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    {columns.map((column) => (
                      <td
                        key={String(column.name)}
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
        <div className="flex flex-col sm:flex-row justify-between items-center px-4 py-3 border-t bg-[#F9FBFC] text-sm text-gray-600 rounded-b-xl">
          <div className="mb-2 sm:mb-0">
            Showing {indexOfFirstRecord + 1} to{' '}
            {Math.min(indexOfLastRecord, rows.length)} of {rows.length} entries
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-1.5 bg-[#0082BE] text-white rounded hover:bg-[#006A9C] disabled:opacity-50 text-sm"
            >
              <ChevronLeft />
            </button>
            <span className="self-center">{currentPage}</span>
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === Math.ceil(rows.length / recordsPerPage)}
              className="px-4 py-1.5 bg-[#0082BE] text-white rounded hover:bg-[#006A9C] disabled:opacity-50 text-sm"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper to avoid crashing on broken cell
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
