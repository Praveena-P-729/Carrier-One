import React from 'react';
import { FolderSearch } from 'lucide-react';
import Button from './Button';

export const EmptyState = ({
  icon: Icon = FolderSearch,
  title = 'No records found',
  description = 'There are no items to display at this moment.',
  actionLabel,
  onAction,
  actionVariant = 'primary',
  className = '',
}) => {
  return (
    <div
      className={`rounded-[12px] border border-[#E7E5DF] bg-white p-8 sm:p-10 text-center shadow-[0_1px_3px_rgba(36,52,71,0.02)] ${className}`}
    >
      <div className="w-12 h-12 rounded-[8px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#737B83] flex items-center justify-center mx-auto mb-3.5">
        <Icon className="w-6 h-6 text-[#243447]" />
      </div>
      <h3 className="text-base font-semibold text-[#243447] tracking-tight">{title}</h3>
      <p className="text-xs text-[#737B83] max-w-sm mx-auto mt-1.5 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant={actionVariant} size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;
