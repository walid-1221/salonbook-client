'use client';

import React, { useState } from 'react';
import { Star, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ReviewPage() {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    text: '',
    rating: 5,
  });
  
  const [hoverRating, setHoverRating] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch("http://localhost:8000/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();
      
      if (res.ok && data.ok) {
        setStatus('success');
        setMessage("Thank you! Your review has been submitted successfully.");
        setFormData({ name: '', country: '', text: '', rating: 5 }); // ফর্ম রিসেট
      } else {
        setStatus('error');
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus('error');
      setMessage("Failed to connect to the server.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-gray-500 hover:text-orange-500 transition-colors mb-8 font-medium">
          <ArrowLeft size={18} className="mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Rate <span className="text-orange-500">Us</span>
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            We value your feedback! Let us know about your experience at our salon. Your reviews help us improve and serve you better.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
          
          {status === 'success' ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Review Submitted!</h3>
              <p className="text-gray-500 mb-8">{message}</p>
              <Link href="/" className="bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors inline-block">
                Go Back Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* রেটিং সিলেকশন (Interactive Stars) */}
              <div className="text-center mb-8">
                <label className="block text-lg font-semibold text-gray-700 mb-3">How would you rate us?</label>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        size={48} 
                        className={`${
                          star <= (hoverRating || formData.rating) 
                            ? 'fill-orange-500 text-orange-500' 
                            : 'fill-gray-200 text-gray-200'
                        } transition-colors`} 
                      />
                    </button>
                  ))}
                </div>
                <p className="text-orange-500 font-bold mt-2 h-6">
                  {formData.rating === 5 ? 'Excellent!' : formData.rating === 4 ? 'Very Good' : formData.rating === 3 ? 'Good' : formData.rating === 2 ? 'Fair' : 'Poor'}
                </p>
              </div>

              {/* নাম এবং দেশ */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. John Doe"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Country (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Bangladesh"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  />
                </div>
              </div>

              {/* রিভিউ টেক্সট */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review *</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="Tell us what you loved about your experience..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none"
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                />
              </div>

              {/* সাবমিট বাটন */}
              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-[#1a1a1a] hover:bg-black text-white font-bold py-4 rounded-lg transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Review'
                  )}
                </button>
                {status === 'error' && <p className="text-red-500 text-center mt-4 font-medium">{message}</p>}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}