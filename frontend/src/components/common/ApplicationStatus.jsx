import React from 'react';
import { Clock, Eye, Calendar, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export const ApplicationStatus = ({ status = 'applied', size = 'md', className = '' }) => {
  const normStatus = (status || '').toLowerCase().replace(/[\s-]/g, '_');

  const configs = {
    applied: {
      label: 'Applied',
      icon: Clock,
      style: 'bg-[#F7F6F2] text-[#737B83] border-[#E7E5DF]',
    },
    under_review: {
      label: 'Under Review',
      icon: Eye,
      style: 'bg-[#F0F7F6] text-[#39796F] border-[#DCEEED]',
    },
    review: {
      label: 'Under Review',
      icon: Eye,
      style: 'bg-[#F0F7F6] text-[#39796F] border-[#DCEEED]',
    },
    interview: {
      label: 'Interview',
      icon: Calendar,
      style: 'bg-[#243447]/10 text-[#243447] border-[#243447]/20',
    },
    interview_scheduled: {
      label: 'Interview Scheduled',
      icon: Calendar,
      style: 'bg-[#243447]/10 text-[#243447] border-[#243447]/20',
    },
    selected: {
      label: 'Selected / Offer',
      icon: CheckCircle2,
      style: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    offer: {
      label: 'Offer Extended',
      icon: CheckCircle2,
      style: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    rejected: {
      label: 'Not Selected',
      icon: XCircle,
      style: 'bg-[#FAF3F0] text-[#C27357] border-[#F5E5DF]',
    },
    closed: {
      label: 'Closed',
      icon: AlertCircle,
      style: 'bg-[#F7F6F2] text-[#737B83] border-[#E7E5DF]',
    },
  };

  const current = configs[normStatus] || configs.applied;
  const Icon = current.icon;
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border font-semibold tracking-wide ${current.style} ${sizeClasses} ${className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{current.label}</span>
    </span>
  );
};

export default ApplicationStatus;
