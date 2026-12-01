import React from 'react';
import { ShieldCheck, CheckCircle2, XCircle, AlertCircle, Sparkles } from 'lucide-react';
import Button from './Button';

export const EligibilityCard = ({
  evaluation = null,
  onEvaluate,
  isLoading = false,
  className = '',
}) => {
  if (!evaluation) {
    return (
      <div
        className={`rounded-[12px] border border-[#E7E5DF] bg-white p-5 shadow-[0_1px_3px_rgba(36,52,71,0.02)] ${className}`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[8px] bg-[#F0F7F6] text-[#39796F] border border-[#DCEEED] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#243447]">Eligibility Engine</h3>
            <p className="text-xs text-[#737B83] mt-1 leading-relaxed">
              Verify your qualification match against this opportunity's academic and batch requirements.
            </p>
            {onEvaluate && (
              <div className="mt-3">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={onEvaluate}
                  disabled={isLoading}
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1 text-[#D58B70]" />
                  <span>{isLoading ? 'Checking Eligibility...' : 'Check My Eligibility'}</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const {
    is_eligible = false,
    score = 0,
    criteria_checks = [],
    skill_match = { matched: [], missing: [] },
  } = evaluation;

  return (
    <div
      className={`rounded-[12px] border border-[#E7E5DF] bg-white p-5 shadow-[0_1px_3px_rgba(36,52,71,0.02)] ${className}`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#E7E5DF]">
        <div className="flex items-center gap-2">
          {is_eligible ? (
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-7 h-7 rounded-full bg-[#FAF3F0] text-[#D58B70] flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          )}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#737B83]">
              Evaluation Verdict
            </h4>
            <span
              className={`text-sm font-bold ${
                is_eligible ? 'text-emerald-700' : 'text-[#C27357]'
              }`}
            >
              {is_eligible ? 'You Meet All Criteria' : 'Criteria Gap Identified'}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-[#243447]">{score}%</div>
          <span className="text-[10px] uppercase font-semibold text-[#737B83]">Match Score</span>
        </div>
      </div>

      {/* Criteria Breakdown */}
      {criteria_checks.length > 0 && (
        <div className="py-3 space-y-2 border-b border-[#E7E5DF]">
          {criteria_checks.map((check, idx) => (
            <div key={idx} className="flex items-start justify-between text-xs">
              <div className="flex items-center gap-1.5 text-[#252B32]">
                {check.passed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#39796F] shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-[#D58B70] shrink-0" />
                )}
                <span className="font-medium">{check.name || check.label}</span>
              </div>
              <span className="text-[11px] text-[#737B83]">{check.details || check.student_value || '—'}</span>
            </div>
          ))}
        </div>
      )}

      {/* Skills Match Summary */}
      {(skill_match.matched.length > 0 || skill_match.missing.length > 0) && (
        <div className="pt-3 text-xs space-y-2">
          {skill_match.matched.length > 0 && (
            <div>
              <span className="text-[11px] font-semibold text-[#39796F]">
                Matching Skills ({skill_match.matched.length}):
              </span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {skill_match.matched.map((s, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-[4px] bg-[#F0F7F6] text-[#39796F] text-[11px] border border-[#DCEEED]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {skill_match.missing.length > 0 && (
            <div className="pt-1">
              <span className="text-[11px] font-semibold text-[#D58B70]">
                Recommended Skills to Learn ({skill_match.missing.length}):
              </span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {skill_match.missing.map((s, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-[4px] bg-[#FAF3F0] text-[#C27357] text-[11px] border border-[#F5E5DF]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EligibilityCard;
