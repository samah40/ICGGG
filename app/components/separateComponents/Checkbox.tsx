import React, { useState } from 'react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label }) => {
  return (
    <label className="flex items-center space-x-3 cursor-pointer">
      <div className="relative">
        {/* Hidden native checkbox */}
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        
        {/* Custom checkbox */}
        <div 
          className={`
            w-5 h-5 flex items-center justify-center rounded
            ${checked 
              ? 'bg-orange-500 border-orange-500' 
              : 'bg-white border-2 border-gray-600'
            }
          `}
        >
          {checked && (
            <svg 
              className="w-4 h-4 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="3" 
                d="M5 13l4 4L19 7" 
              />
            </svg>
          )}
        </div>
      </div>
      {label && <span className="text-gray-700">{label}</span>}
    </label>
  );
};

export default Checkbox;