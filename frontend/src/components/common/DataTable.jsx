import React from 'react';
import EmptyState from './EmptyState';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const DataTable = ({
  columns = [],
  data = [],
  keyField = 'id',
  isLoading = false,
  emptyMessage = 'No records available to display.',
  emptyTitle = 'No data found',
  pagination,
  onRowClick,
  className = '',
}) => {
  return (
    <div
      className={`rounded-[12px] border border-[#E7E5DF] bg-white overflow-hidden shadow-[0_1px_3px_rgba(36,52,71,0.02)] ${className}`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F7F6F2] border-b border-[#E7E5DF]">
              {columns.map((col, idx) => (
                <th
                  key={col.key || idx}
                  className={`px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#737B83] ${
                    col.align === 'right'
                      ? 'text-right'
                      : col.align === 'center'
                      ? 'text-center'
                      : 'text-left'
                  } ${col.headerClassName || ''}`}
                  style={{ width: col.width }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E5DF] text-xs text-[#252B32]">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-[#737B83]">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#39796F] border-t-transparent rounded-full animate-spin" />
                    <span>Loading data...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-8">
                  <EmptyState title={emptyTitle} description={emptyMessage} className="border-0 shadow-none p-4" />
                </td>
              </tr>
            ) : (
              data.map((row, rowIdx) => (
                <tr
                  key={row[keyField] || rowIdx}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition-colors hover:bg-[#F7F6F2]/60 ${
                    onRowClick ? 'cursor-pointer' : ''
                  }`}
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={col.key || colIdx}
                      className={`px-4 py-3.5 align-middle ${
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left'
                      } ${col.cellClassName || ''}`}
                    >
                      {col.render ? col.render(row[col.key], row, rowIdx) : row[col.key] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && data.length > 0 && (
        <div className="px-4 py-3 border-t border-[#E7E5DF] bg-[#F7F6F2] flex items-center justify-between text-xs text-[#737B83]">
          <div>
            Showing <span className="font-semibold text-[#243447]">{pagination.from || 1}</span> to{' '}
            <span className="font-semibold text-[#243447]">{pagination.to || data.length}</span> of{' '}
            <span className="font-semibold text-[#243447]">{pagination.total || data.length}</span> results
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={pagination.currentPage <= 1}
              onClick={pagination.onPrev}
              className="p-1.5 rounded-[6px] border border-[#E7E5DF] bg-white text-[#252B32] disabled:opacity-40 hover:bg-[#F7F6F2]"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold text-[#243447]">
              {pagination.currentPage || 1} / {pagination.totalPages || 1}
            </span>
            <button
              disabled={pagination.currentPage >= pagination.totalPages}
              onClick={pagination.onNext}
              className="p-1.5 rounded-[6px] border border-[#E7E5DF] bg-white text-[#252B32] disabled:opacity-40 hover:bg-[#F7F6F2]"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
