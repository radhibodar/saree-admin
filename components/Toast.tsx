"use client";

import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useAdmin();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`flex items-center justify-between p-4 rounded shadow-xl text-white text-xs font-semibold tracking-wide border transition-all duration-300 ${
            toast.type === 'success' 
              ? 'bg-[#2b0f0f] border-[#e2c076] text-[#e2c076]' 
              : toast.type === 'error'
              ? 'bg-red-900 border-red-500 text-white'
              : 'bg-stone-800 border-stone-600 text-stone-200'
          }`}
        >
          <div className="flex items-center gap-3">
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#e2c076] shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-blue-400 shrink-0" />}
            <span>{toast.message}</span>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="hover:opacity-75 transition-opacity ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
