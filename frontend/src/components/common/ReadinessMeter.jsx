import React from 'react';
import { Award, CheckCircle2, AlertCircle } from 'lucide-react';

export const ReadinessMeter = ({
  score = 0,
  breakdown = [],
  showBreakdown = true,
  className = '',
}) => {
  const normalizedScore = Math.min(100, Math.max(0, Math.round(score)));

  const getTier = (val) => {
    if (val >= 80) return { label: 'High Readiness', color: 'text-emerald-700', bar: 'bg-emerald-600' };
    if (val >= 50) return { label: 'Moderate Readiness', color: 'text-[#39796F]', bar: 'bg-[#39796F]' };
    return { label: 'Needs Profile Details', color: 'text-[#D58B70]', bar: 'bg-[#D58B70]' };
  };

  const tier = getTier(normalizedScore);

  return (
    <div
      className={`rounded-[12px] border border-[#E7E5DF] bg-white p-5 shadow-[0_1px_3px_rgba(36,52,71,0.02)] ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737B83]">
            Candidate Readiness
          </span>
          <h3 className="text-base font-bold text-[#243447]">Career Readiness Score</h3>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#243447] tracking-tight">{normalizedScore}%</div>
          <span className={`text-[11px] font-semibold ${tier.color}`}>{tier.label}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-[#F7F6F2] border border-[#E7E5DF] rounded-full overflow-hidden mb-4">
        <div
          className={`h-full ${tier.bar} transition-all duration-500 rounded-full`}
          style={{ width: `${normalizedScore}%` }}
        />
      </div>

      {showBreakdown && breakdown.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-[#E7E5DF]">
          {breakdown.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-[#252B32]">
                {item.complete ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#39796F]" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-[#D58B70]" />
                )}
                <span>{item.label}</span>
              </div>
              <span className="font-semibold text-[#737B83]">+{item.weight}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReadinessMeter;
