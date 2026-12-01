import React from 'react';
import { Bell, CheckCircle2, Clock, Building2, Briefcase, X } from 'lucide-react';

export const NotificationPanel = ({
  notifications = [],
  onClose,
  onMarkAllRead,
  className = '',
}) => {
  const defaultItems = [
    {
      id: 1,
      title: 'Opportunity Recommended',
      desc: 'Goldman Sachs posted Software Engineering Summer Analyst matching your skills.',
      time: '10m ago',
      unread: true,
      icon: Briefcase,
    },
    {
      id: 2,
      title: 'Application Status Update',
      desc: 'TechCorp Solutions moved your application to Under Review.',
      time: '2h ago',
      unread: false,
      icon: Clock,
    },
    {
      id: 3,
      title: 'Profile Readiness',
      desc: 'Add your GitHub profile and graduation year to reach 100% readiness.',
      time: '1d ago',
      unread: false,
      icon: CheckCircle2,
    },
  ];

  const items = notifications.length > 0 ? notifications : defaultItems;

  return (
    <div
      className={`w-80 rounded-[12px] border border-[#E7E5DF] bg-white shadow-lg overflow-hidden text-xs text-[#252B32] ${className}`}
    >
      <div className="px-4 py-3 border-b border-[#E7E5DF] bg-[#F7F6F2] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#39796F]" />
          <span className="font-bold text-[#243447]">Notifications</span>
        </div>
        <div className="flex items-center gap-2">
          {onMarkAllRead && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[11px] font-semibold text-[#39796F] hover:underline"
            >
              Mark all read
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-[#737B83] hover:text-[#252B32]"
              aria-label="Close notifications"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-[#E7E5DF] max-h-80 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon || Bell;
          return (
            <div
              key={item.id}
              className={`p-3.5 flex items-start gap-3 transition-colors hover:bg-[#F7F6F2]/70 ${
                item.unread ? 'bg-[#F0F7F6]/30' : ''
              }`}
            >
              <div className="w-8 h-8 rounded-[6px] bg-[#F7F6F2] border border-[#E7E5DF] text-[#39796F] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="font-semibold text-[#243447] truncate">{item.title}</h4>
                  <span className="text-[10px] text-[#737B83] shrink-0">{item.time}</span>
                </div>
                <p className="text-[11px] text-[#737B83] mt-0.5 leading-snug line-clamp-2">
                  {item.desc || item.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationPanel;
