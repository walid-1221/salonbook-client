'use client'; // ✅ শুধু এই ছোট অংশটুকু ক্লায়েন্ট

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Marquee from 'react-fast-marquee';

export default function MarqueeClient({ packages }: { packages: any[] }) {
  return (
    <Marquee 
      gradient={true} 
      gradientColor="#111111" 
      speed={50} 
      pauseOnHover={true}
      className="py-4"
    >
{packages.slice(0, 6).map((pkg: any, index: number) => (
        <div
          key={pkg._id || index}
          className="mx-4 w-80 bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-orange-500 transition-all duration-300 group"
        >
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={pkg.image || "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800"}
              alt={pkg.title || "Package"}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          </div>

          <div className="p-5">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-white group-hover:text-orange-500">
                {pkg.title}
              </h3>
              <span className="text-orange-500 font-bold text-xl">
                {typeof pkg.price === 'number' ? `$${pkg.price}` : pkg.price}
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-4 line-clamp-2">
              {pkg.desc || pkg.description || "Premium grooming package."}
            </p>
            <Link
              href={pkg.link || "/booking"}
              className="block w-full text-center py-2 bg-gray-800 text-white rounded-lg hover:bg-orange-500 font-medium"
            >
              Book Now
            </Link>
          </div>
        </div>
      ))}
    </Marquee>
  );
}