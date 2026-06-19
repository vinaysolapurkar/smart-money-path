'use client';

import { useState, use } from 'react';
import { tools } from '@/data/tools';
import { getToolConfig } from '@/lib/toolDefinitions';
import type { ResultItem } from '@/lib/toolDefinitions';
import Link from 'next/link';

const colorMap = {
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  red: 'bg-red-50 text-red-700 border-red-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
};

const highlightColorMap = {
  green: 'bg-emerald-600 text-white',
  red: 'bg-red-600 text-white',
  amber: 'bg-amber-500 text-white',
  blue: 'bg-blue-600 text-white',
};

export default function ToolPage({ params }: { params: Promise<{ toolId: string }> }) {
  const { toolId } = use(params);
  const tool = tools.find((t) => t.id === toolId);
  const config = getToolConfig(toolId);
  const [values, setValues] = useState<Record<string, number | string>>(() => {
    const initial: Record<string, number | string> = {};
    config?.fields.forEach((f) => {
      initial[f.name] = f.defaultValue ?? (f.type === 'text' ? '' : 0);
    });
    return initial;
  });
  const [results, setResults] = useState<ResultItem[] | null>(null);

  if (!tool || !config) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Tool Not Found</h1>
          <Link href="/tools" className="text-emerald-600 hover:text-emerald-700">Back to Tools</Link>
        </div>
      </div>
    );
  }

  const handleCalculate = () => {
    const res = config.calculate(values);
    setResults(res);
    try {
      const saved = JSON.parse(localStorage.getItem('smp_tool_history') || '[]');
      saved.unshift({ toolId, date: new Date().toISOString(), results: res.slice(0, 3) });
      localStorage.setItem('smp_tool_history', JSON.stringify(saved.slice(0, 50)));
    } catch {}
  };

  const handleChange = (name: string, value: string, type: string) => {
    setValues((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const relatedTools = tools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Link href="/tools" className="text-emerald-400 hover:text-emerald-300 text-sm flex items-center gap-1 mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to All Tools
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{tool.icon}</span>
            <div>
              <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">{tool.category}</span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-white">{tool.name}</h1>
            </div>
          </div>
          <p className="text-gray-300 text-lg">{tool.description}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-8">
        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Enter Your Numbers</h2>
          <div className="grid gap-5">
            {config.fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    value={values[field.name] as string}
                    onChange={(e) => handleChange(field.name, e.target.value, 'text')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : (
                  <div className="relative">
                    {field.prefix && (
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">{field.prefix}</span>
                    )}
                    <input
                      type={field.type}
                      value={values[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.value, field.type)}
                      placeholder={field.placeholder}
                      min={field.min}
                      max={field.max}
                      step={field.step || (field.type === 'number' ? 1 : undefined)}
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${field.prefix ? 'pl-8' : ''} ${field.suffix ? 'pr-8' : ''}`}
                    />
                    {field.suffix && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">{field.suffix}</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={handleCalculate}
            className="w-full mt-8 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors text-lg shadow-lg shadow-emerald-600/25"
          >
            {config.buttonText || 'Calculate'}
          </button>
        </div>

        {/* Results */}
        {results && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Results</h2>
            <div className="space-y-3">
              {results.map((result, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-4 rounded-xl border ${
                    result.highlight
                      ? highlightColorMap[result.color || 'green']
                      : result.color
                      ? colorMap[result.color]
                      : 'bg-gray-50 text-gray-700 border-gray-200'
                  }`}
                >
                  <span className={`text-sm font-medium ${result.highlight ? 'text-inherit' : ''}`}>
                    {result.label}
                  </span>
                  <span className={`font-bold ${result.highlight ? 'text-2xl' : 'text-lg'}`}>
                    {result.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Save / Share */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  const text = results.map((r) => `${r.label}: ${r.value}`).join('\n');
                  navigator.clipboard?.writeText(text);
                }}
                className="px-4 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                Copy Results
              </button>
              <button
                onClick={() => {
                  setResults(null);
                  const initial: Record<string, number | string> = {};
                  config.fields.forEach((f) => {
                    initial[f.name] = f.defaultValue ?? (f.type === 'text' ? '' : 0);
                  });
                  setValues(initial);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        )}

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <div className="mb-16">
            <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">Related Tools</h2>
            <div className="grid grid-cols-2 gap-4">
              {relatedTools.map((t) => (
                <Link
                  key={t.id}
                  href={`/tools/${t.id}`}
                  className="group bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span className="text-2xl">{t.icon}</span>
                  <h3 className="text-sm font-semibold text-gray-900 mt-2 group-hover:text-emerald-600 transition-colors">{t.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
