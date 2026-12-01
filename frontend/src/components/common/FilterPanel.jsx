import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import Button from './Button';

export const FilterPanel = ({
  filters = {},
  onChange,
  onReset,
  opportunityTypes = ['All', 'Job', 'Internship'],
  workModes = ['All', 'Remote', 'Hybrid', 'On-site'],
  className = '',
}) => {
  return (
    <div
      className={`rounded-[12px] border border-[#E7E5DF] bg-white p-5 shadow-[0_1px_3px_rgba(36,52,71,0.02)] space-y-5 ${className}`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
        <div className="flex items-center gap-2 text-[#243447] font-semibold text-sm">
          <Filter className="w-4 h-4 text-[#39796F]" />
          <span>Filter Opportunities</span>
        </div>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] font-semibold text-[#D58B70] hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Opportunity Type */}
      <div>
        <label className="block text-xs font-semibold text-[#252B32] mb-2">
          Opportunity Type
        </label>
        <div className="flex flex-wrap gap-1.5">
          {opportunityTypes.map((type) => {
            const isSelected = (filters.type || 'All').toLowerCase() === type.toLowerCase();
            return (
              <button
                key={type}
                type="button"
                onClick={() => onChange({ ...filters, type: type === 'All' ? '' : type.toLowerCase() })}
                className={`h-[32px] px-3 rounded-[6px] text-xs font-semibold border transition ${
                  isSelected
                    ? 'bg-[#243447] text-white border-[#243447]'
                    : 'bg-white text-[#737B83] border-[#E7E5DF] hover:bg-[#F7F6F2] hover:text-[#252B32]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Work Mode */}
      <div>
        <label className="block text-xs font-semibold text-[#252B32] mb-2">
          Work Mode
        </label>
        <div className="flex flex-wrap gap-1.5">
          {workModes.map((mode) => {
            const isSelected = (filters.work_mode || 'All').toLowerCase() === mode.toLowerCase();
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChange({ ...filters, work_mode: mode === 'All' ? '' : mode.toLowerCase() })}
                className={`h-[32px] px-3 rounded-[6px] text-xs font-semibold border transition ${
                  isSelected
                    ? 'bg-[#243447] text-white border-[#243447]'
                    : 'bg-white text-[#737B83] border-[#E7E5DF] hover:bg-[#F7F6F2] hover:text-[#252B32]'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Min CGPA filter */}
      <div>
        <div className="flex items-center justify-between text-xs font-semibold text-[#252B32] mb-1.5">
          <span>Minimum CGPA Required</span>
          <span className="text-[#39796F] font-bold">{filters.min_cgpa ? `${filters.min_cgpa} / 10` : 'Any'}</span>
        </div>
        <input
          type="range"
          min="0"
          max="9"
          step="0.5"
          value={filters.min_cgpa || 0}
          onChange={(e) => onChange({ ...filters, min_cgpa: parseFloat(e.target.value) || 0 })}
          className="w-full accent-[#39796F] cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-[#737B83] mt-1">
          <span>No min</span>
          <span>6.0</span>
          <span>7.5</span>
          <span>9.0</span>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
