import React from 'react';
import { Building2, Globe, MapPin, Users, CheckCircle2, ShieldAlert } from 'lucide-react';
import Button from './Button';

export const CompanyCard = ({
  company = {},
  onSelect,
  actionLabel,
  onAction,
  className = '',
}) => {
  const {
    name = 'Organization',
    website,
    industry = 'Technology',
    size = '50-200 employees',
    location = 'Location unspecified',
    description,
    is_verified = false,
  } = company;

  return (
    <div
      onClick={onSelect}
      className={`rounded-[12px] border border-[#E7E5DF] bg-white p-5 shadow-[0_1px_3px_rgba(36,52,71,0.02)] transition-all ${
        onSelect ? 'cursor-pointer hover:border-[#39796F]/40 hover:shadow-sm' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-[8px] bg-[#243447] text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-bold text-[#243447] leading-tight">{name}</h3>
              {is_verified ? (
                <span title="Verified Enterprise">
                  <CheckCircle2 className="w-4 h-4 text-[#39796F]" />
                </span>
              ) : (
                <span title="Pending Verification">
                  <ShieldAlert className="w-4 h-4 text-[#D58B70]" />
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-[#737B83]">
              <span>{industry}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {size}
              </span>
            </div>
          </div>
        </div>

        {website && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 rounded-[6px] border border-[#E7E5DF] text-[#737B83] hover:text-[#252B32] hover:bg-[#F7F6F2]"
            title="Visit Website"
          >
            <Globe className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {description && (
        <p className="text-xs text-[#737B83] line-clamp-2 leading-relaxed mb-3">
          {description}
        </p>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-[#E7E5DF] text-xs">
        <span className="flex items-center gap-1 text-[#737B83]">
          <MapPin className="w-3.5 h-3.5" />
          {location}
        </span>
        {actionLabel && onAction && (
          <Button
            size="sm"
            variant="secondary"
            onClick={(e) => {
              e.stopPropagation();
              onAction(company);
            }}
          >
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default CompanyCard;
