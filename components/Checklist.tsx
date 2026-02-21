import React from 'react';
import { ChecklistItem } from '../types';

interface ChecklistProps {
  items: ChecklistItem[];
  checkedItems: Set<string>;
  onToggle: (id: string) => void;
}

export const Checklist: React.FC<ChecklistProps> = ({ items, checkedItems, onToggle }) => {
  return (
    <ul className="space-y-3 mt-4">
      {items.map((item) => {
        const isChecked = checkedItems.has(item.id);
        return (
          <li
            key={item.id}
            className={`flex items-start p-3 rounded-lg transition-all duration-200 border ${
              isChecked
                ? 'bg-indigo-50 border-indigo-100'
                : 'bg-white border-slate-200 hover:border-indigo-300'
            }`}
          >
            <div className="flex items-center h-5">
              <input
                id={item.id}
                name={item.id}
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggle(item.id)}
                className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600 cursor-pointer transition-colors"
              />
            </div>
            <div className="ml-3 text-sm">
              <label
                htmlFor={item.id}
                className={`font-medium cursor-pointer select-none ${
                  isChecked ? 'text-indigo-900 line-through opacity-70' : 'text-slate-700'
                }`}
              >
                {item.text}
              </label>
            </div>
          </li>
        );
      })}
    </ul>
  );
};