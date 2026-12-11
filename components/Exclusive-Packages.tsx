import React from 'react';
import MarqueeClient from '@/components/MarqueeClient'; 

interface BookingPackage {
  _id: string;
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  price: number;
  duration: string;
}

export async function ExclusivePackages() {
  let packages: BookingPackage[] = []; 
  
  try {
    const res = await fetch("http://localhost:8000/booking-packages", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      // ✅ এখানে data.packages থেকে ডেটা নিচ্ছি, কারণ আপনার API-তে packages কী-এর ভেতরে ডেটা আছে
      packages = data.packages || []; 
    }
  } catch (error) {
    console.error("API Error:", error);
  }

  return (
    <section className="py-16 bg-[#111111] overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Our Exclusive <span className="text-orange-500">Packages</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Book one of our premium combination packages for the ultimate grooming experience.
        </p>
      </div>
      
      {/* ✅ চেক করে দেখছি ডেটা অ্যারে হিসেবে আছে কি না */}
      {!Array.isArray(packages) || packages.length === 0 ? (
        <p className="text-center text-gray-500">No packages found.</p>
      ) : (
        <MarqueeClient packages={packages} />
      )}
    </section>
  );
}