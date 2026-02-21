import React, { useState } from 'react';
import { TEMPLATES } from '../constants';

export const TemplatesView: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-8 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Templates & Resources</h2>
        <p className="text-slate-500 mt-2">Standardized documents to speed up your workflow. Copy and use them in your project.</p>
      </div>

      <div className="grid gap-8">
        {TEMPLATES.map((template) => (
          <div key={template.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-100">
              <h3 className="font-semibold text-slate-800">{template.title}</h3>
              <button
                onClick={() => handleCopy(template.id, template.content)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
                  copiedId === template.id
                    ? 'bg-green-100 text-green-700'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100'
                }`}
              >
                {copiedId === template.id ? 'Copied!' : 'Copy to Clipboard'}
              </button>
            </div>
            <div className="p-6 bg-slate-50/50">
              <pre className="whitespace-pre-wrap font-mono text-sm text-slate-600 bg-white p-4 rounded-lg border border-slate-200 overflow-x-auto">
                {template.content}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};