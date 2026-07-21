import React, { useMemo } from 'react';
import { cn } from '../../utils/cn';

const Table = ({ columns, data, className }) => {
  const renderedRows = useMemo(() => {
    if (!data || data.length === 0) {
      return (
        <tr>
          <td colSpan={columns.length} className="px-6 py-8 text-center text-white">
            No records found.
          </td>
        </tr>
      );
    }

    return data.map((item, index) => (
      <tr 
        key={item.id || index} 
        className="border-b border-origin-subtle"
      >
        {columns.map((col, colIndex) => (
          <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-white">
            {col.render ? col.render(item) : item[col.key]}
          </td>
        ))}
      </tr>
    ));
  }, [data, columns]);

  return (
    <div className={cn("overflow-x-auto rounded-lg border border-white shadow-sm bg-origin", className)}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-primary text-white border-b border-white text-sm font-semibold">
            {columns.map((col, index) => (
              <th key={index} className="px-6 py-4 whitespace-nowrap">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {renderedRows}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(Table);
