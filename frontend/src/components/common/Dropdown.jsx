import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Reusable Dropdown Component
 * Adheres strictly to CareerOne Design System tokens (42px triggers, 8px radius, 12px menu card).
 */
export const Dropdown = ({
  triggerLabel = 'Select Option',
  triggerIcon = null,
  items = [], // Array of { label, icon, badge, onClick, danger }
  selectedItem = null,
  variant = 'default', // 'default' | 'primary' | 'outline'
  align = 'left', // 'left' | 'right'
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const TriggerIcon = triggerIcon;

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="h-[42px] px-4 rounded-[8px] border border-[#E7E5DF] bg-white hover:bg-[#F7F6F2] text-[#252B32] text-xs font-semibold inline-flex items-center gap-2 transition shadow-xs focus:outline-none focus:border-[#243447]"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {TriggerIcon && <TriggerIcon className="w-4 h-4 text-[#737B83]" />}
        <span>{selectedItem?.label || triggerLabel}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-[#737B83] transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} mt-1.5 w-56 rounded-[12px] bg-white border border-[#E7E5DF] shadow-lg p-1.5 z-50 animate-fade-in font-sans`}
          role="menu"
        >
          {items.map((item, idx) => {
            const ItemIcon = item.icon;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  item.onClick?.();
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[8px] text-xs font-medium transition ${
                  item.danger
                    ? 'text-rose-600 hover:bg-rose-50'
                    : 'text-[#252B32] hover:bg-[#F7F6F2] hover:text-[#243447]'
                }`}
                role="menuitem"
              >
                <div className="flex items-center gap-2.5 truncate">
                  {ItemIcon && <ItemIcon className={`w-3.5 h-3.5 ${item.danger ? 'text-rose-600' : 'text-[#737B83]'}`} />}
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px] bg-[#F7F6F2] text-[#737B83] border border-[#E7E5DF]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
