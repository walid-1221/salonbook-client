import { SalonHero } from "@/components/salon-hero";
import { SignatureServices } from "@/components/signature-services";
import { ExclusivePackages } from "@/components/Exclusive-Packages";
import { Testimonials } from "@/components/Testimonials";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <SalonHero />
      <SignatureServices />
      <Suspense fallback={<p className="text-center text-white py-10">Loading Packages...</p>}>
        <ExclusivePackages />
      </Suspense>
               <Testimonials />

     
    </>
  );
}
