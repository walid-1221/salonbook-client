'use client';

import React, { useState } from 'react';

export default function ReviewForm() {
  const [formData, setFormData] = useState({ name: '', country: '', text: '', rating: 5 });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      
      if (data.ok) {
        setMessage("Thank you! Your review has been submitted.");
        setFormData({ name: '', country: '', text: '', rating: 5 }); // ফর্ম খালি করা
      } else {
        setMessage("Something went wrong.");
      }
    } catch (error) {
      setMessage("Failed to connect to the server.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto mt-10">
      <h3 className="text-2xl font-bold mb-4 text-gray-800">Leave a Review</h3>
      
      {message && <p className="text-green-600 mb-4">{message}</p>}
      
      <input 
        type="text" placeholder="Your Name" required
        className="w-full border p-3 rounded-lg mb-3"
        value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input 
        type="text" placeholder="Country (Optional)"
        className="w-full border p-3 rounded-lg mb-3"
        value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })}
      />
      <textarea 
        placeholder="Write your review here..." required rows={4}
        className="w-full border p-3 rounded-lg mb-3"
        value={formData.text} onChange={(e) => setFormData({ ...formData, text: e.target.value })}
      />
      
      {/* রেটিং সিলেক্ট */}
      <select 
        className="w-full border p-3 rounded-lg mb-4"
        value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
      >
        <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
        <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
        <option value={3}>⭐⭐⭐ (3 Stars)</option>
        <option value={2}>⭐⭐ (2 Stars)</option>
        <option value={1}>⭐ (1 Star)</option>
      </select>

      <button type="submit" className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600">
        Submit Review
      </button>
    </form>
  );
}