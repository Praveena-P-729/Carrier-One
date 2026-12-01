import React from 'react';
import { X, Check, AlertCircle } from 'lucide-react';

export const SkillTag = ({
  skill,
  onRemove,
  status = 'default', // 'default' | 'matched' | 'gap' | 'highlight'
  size = 'md', // 'sm' | 'md'
  className = '',
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  const statusStyles = {
    default: 'bg-[#F7F6F2] border-[#E7E5DF] text-[#252B32]',
    matched: 'bg-[#F0F7F6] border-[#DCEEED] text-[#39796F] font-semibold',
    gap: 'bg-[#FAF3F0] border-[#F5E5DF] text-[#C27357] font-semibold',
    highlight: 'bg-[#243447]/10 border-[#243447]/20 text-[#243447] font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border ${statusStyles[status]} ${sizeClasses} ${className}`}
    >
      {status === 'matched' && <Check className="w-3 h-3 text-[#39796F]" />}
      {status === 'gap' && <AlertCircle className="w-3 h-3 text-[#D58B70]" />}
      <span>{typeof skill === 'string' ? skill : skill.name || skill.label}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(skill);
          }}
          className="hover:text-rose-600 transition-colors ml-0.5"
          aria-label={`Remove ${skill}`}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};

export default SkillTag;
