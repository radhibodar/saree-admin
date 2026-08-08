"use client";

import React, { useState } from 'react';
import { MessageSquare, Mail, Phone, Calendar, CheckCircle2, Clock, Eye, Trash2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function InquiriesPage() {
  const { inquiries, updateInquiryStatus } = useAdmin();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#e2c076]" /> Customer Inquiries & Support Desk
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Manage messages from contact forms, order tracking requests, and tailoring queries.
          </p>
        </div>
      </div>

      {/* Inquiries List */}
      <div className="space-y-4">
        {inquiries.map((inquiry) => (
          <div key={inquiry.id} className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif font-bold text-[#2b0f0f] text-base">{inquiry.subject}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    inquiry.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {inquiry.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-stone-600 mt-1 font-medium">
                  <span className="font-bold text-stone-900">{inquiry.customerName}</span>
                  <span className="flex items-center gap-1 text-stone-500"><Mail className="w-3.5 h-3.5 text-stone-400" /> {inquiry.email}</span>
                  <span className="flex items-center gap-1 text-stone-500 font-mono text-[11px]"><Phone className="w-3.5 h-3.5 text-stone-400" /> {inquiry.phone}</span>
                </div>
              </div>

              <div className="text-stone-400 text-[11px] font-mono">
                {new Date(inquiry.date).toLocaleDateString('en-IN', {
                  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                })}
              </div>
            </div>

            {/* Message Body */}
            <p className="text-xs text-stone-800 leading-relaxed bg-[#fdfaf6] p-4 rounded border border-[#e2c076]/30">
              "{inquiry.message}"
            </p>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                onClick={() => updateInquiryStatus(inquiry.id, inquiry.status === 'Resolved' ? 'Unread' : 'Resolved')}
                className={`text-xs font-bold px-4 py-1.5 rounded transition-all flex items-center gap-1.5 ${
                  inquiry.status === 'Resolved'
                    ? 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    : 'bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {inquiry.status === 'Resolved' ? 'Mark as Unread' : 'Mark as Resolved'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
