import React from 'react';
import TestimonialsClient from './TestimonialsClient';

export async function Testimonials() {
  let reviews = [];
  
  try {
    const res = await fetch("http://localhost:8000/api/reviews", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      reviews = (data.reviews || []).slice(0, 5); 
    }
  } catch (error) {
    console.error("Failed to fetch reviews", error);
  }

  return (
    <section className="py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* ✅ হেডিং সেকশন (কার্ডের ঠিক উপরে) */}
        <div className="mb-12">
          <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Hear From Our <span className="text-orange-500">Happy Clients</span>
          </h2>
        </div>

        {/* ✅ ডান-বাম স্ক্রলবার রিমুভ করা হয়েছে */}
        <TestimonialsClient reviews={reviews} />
        
      </div>
    </section>
  );
}