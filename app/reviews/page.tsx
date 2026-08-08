"use client";

import React, { useState } from 'react';
import { Star, CheckCircle, XCircle, MessageSquare, ShieldCheck, CornerDownRight, X } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Review } from '../../types/admin';

export default function ReviewsPage() {
  const { reviews, updateReviewStatus, addAdminReply } = useAdmin();

  const [replyingReview, setReplyingReview] = useState<Review | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleOpenReplyModal = (review: Review) => {
    setReplyingReview(review);
    setReplyText(review.adminReply || 'Thank you for your valuable feedback!');
  };

  const handleSaveReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyingReview) {
      addAdminReply(replyingReview.id, replyText);
      setReplyingReview(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <Star className="w-6 h-6 text-[#e2c076] fill-[#e2c076]" /> Customer Reviews & Ratings Moderation
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Approve, reject, and reply to verified customer feedback for sarees & dupattas.
          </p>
        </div>
      </div>

      {/* Rating Summary Bar */}
      <div className="bg-[#fdfaf6] border border-[#e2c076]/40 p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-4xl font-serif font-bold text-[#2b0f0f]">4.9</div>
            <div className="flex text-amber-400 mt-1">
              {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <span className="text-[10px] text-stone-500 font-semibold">{reviews.length} Verified Reviews</span>
          </div>

          <div className="h-12 w-px bg-stone-200 hidden md:block"></div>

          <div className="space-y-1 text-xs text-stone-700 font-medium">
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Real Buyer Verified Feedback
            </p>
            <p className="text-stone-500 text-[11px]">
              Reviews are synced automatically from product pages.
            </p>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-stone-900 text-sm font-sans">{review.customerName}</span>
                  {review.isVerified && (
                    <span className="text-emerald-700 bg-emerald-50 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified Buyer
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-bold text-[#4a1b1b] mt-0.5">Product: {review.productName}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] text-stone-400 font-mono">{review.date}</span>
              </div>
            </div>

            {/* Review Content */}
            <p className="text-xs text-stone-700 leading-relaxed font-medium">
              "{review.text}"
            </p>

            {/* Admin Reply */}
            {review.adminReply && (
              <div className="bg-[#fdfaf6] border-l-2 border-[#e2c076] p-3 rounded-r text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#2b0f0f]">
                  <CornerDownRight className="w-3.5 h-3.5 text-[#e2c076]" /> Store Reply (Maharanisaree):
                </div>
                <p className="text-stone-700 pl-5">{review.adminReply}</p>
              </div>
            )}

            {/* Moderation Controls */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded ${
                  review.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                  review.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  STATUS: {review.status.toUpperCase()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenReplyModal(review)}
                  className="text-xs text-[#2b0f0f] bg-stone-100 hover:bg-[#fdfaf6] border border-stone-200 px-3 py-1 rounded font-bold flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#e2c076]" /> {review.adminReply ? 'Edit Reply' : 'Reply'}
                </button>

                <button
                  onClick={() => updateReviewStatus(review.id, 'Approved')}
                  className="text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1 rounded font-bold"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateReviewStatus(review.id, 'Rejected')}
                  className="text-xs text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-1 rounded font-bold"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reply Modal */}
      {replyingReview && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl border border-stone-200 overflow-hidden">
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-[#e2c076]">
                Reply as Maharanisaree Store
              </h3>
              <button onClick={() => setReplyingReview(null)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReply} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Reply Text *</label>
                <textarea
                  rows={3}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write official store reply..."
                  className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setReplyingReview(null)}
                  className="px-4 py-2 rounded text-stone-600 hover:bg-stone-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2 rounded font-bold uppercase tracking-wider"
                >
                  Post Reply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
