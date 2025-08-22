"use client";

import { Button } from "@/components/ui/button";
import { Printer, Package, Share2  } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const goToForm = () => {
    router.push("/print")
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50 flex flex-col items-center justify-center p-6 space-y-16">
      <section className="text-center max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-4 animate-fadeIn">
          Ship Packages Effortlessly
        </h1>
        <p className="text-xl md:text-2xl text-blue-800 mb-6 animate-fadeIn animate-delay-200">
          Create USPS shipping labels in seconds, track your packages, and stay organized.
        </p>
        <div className="w-full flex text-center justify-center">
          <Image alt='Shipping Packages' src={'/banner.png'} width={300} height={100} className="drop-shadow-lg"/>
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl text-center">
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <div className="text-blue-600 mb-4">
            <Printer className="mx-auto h-10 w-10" />
          </div>
          <h3 className="font-bold text-lg mb-2">Print Labels Fast</h3>
          <p className="text-blue-800 text-sm">
            Generate USPS shipping labels in just a few clicks, ready to print.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-blue-600 mb-4">
            <Package className="mx-auto h-10 w-10" />
          </div>
          <h3 className="font-bold text-lg mb-2">Track Packages</h3>
          <p className="text-blue-800 text-sm">
            Monitor your shipments with real-time tracking numbers.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-blue-600 mb-4">
            <Share2 className="mx-auto h-10 w-10" />
          </div>
          <h3 className="font-bold text-lg mb-2">USPS Trusted</h3>
          <p className="text-blue-800 text-sm">
            Ship with confidence using the trusted USPS network.
          </p>
        </div>
      </section>
      <section className="text-center">
      <Button
          onClick={goToForm}
          className="
            bg-gradient-to-r from-blue-500 to-blue-700 
            hover:from-blue-600 hover:to-blue-800 
            text-white font-bold text-2xl 
            px-10 py-5 rounded-xl 
            flex items-center space-x-4 
            shadow-lg hover:shadow-2xl 
            transform hover:scale-105 
            transition-all duration-300 ease-in-out
            cursor-pointer rounded-sm
          "
        >
          <Printer className="h-24 w-24" />
          <span>Print Shipping Label</span>
        </Button>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease forwards; }
        .animate-delay-200 { animation-delay: 0.2s; }
      `}</style>
    </main>
  );
}
