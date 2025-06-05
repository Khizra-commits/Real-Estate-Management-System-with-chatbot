import { useState } from 'react';
import get from 'lodash/get';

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
    <div className="bg-white rounded shadow">
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap">
          <thead>
            <tr className="font-bold text-left">
              {columns.map((column) => (
                <th
                  key={String(column.name)}
                  className="px-4 py-5 border-r border-gray-200 last:border-r-0"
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
                  className="px-4 py-2 text-center border-t"
                  colSpan={columns.length}
                >
                  No data found.
                </td>
              </tr>
            ) : (
              currentRecords.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-100 focus-within:bg-gray-100 border-t"
                >
                  {columns.map((column) => (
                    <td
                      key={String(column.name)}
                      className="px-4 py-2 border-r border-gray-200 last:border-r-0"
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

      <div className="flex justify-between items-center px-4 py-2 border-t">
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#0082BE] hover:bg-[#006A9C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 cursor-pointer"
        >
          Previous
        </button>
        <span className="text-sm text-gray-700">
          {currentPage} of {Math.ceil(rows.length / recordsPerPage)}
        </span>
        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === Math.ceil(rows.length / recordsPerPage)}
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#0082BE] hover:bg-[#006A9C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
}

/**
 * A helper function to safely render cells and catch unexpected render errors.
 */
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
