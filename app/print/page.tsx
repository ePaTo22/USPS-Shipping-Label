"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Copy, Printer } from "lucide-react";

type Address = {
  name: string;
  street1: string;
  city: string;
  state: string;
  zip: string;
};

type Package = {
  weight: string;
  length: string;
  width: string;
  height: string;
};

export default function LabelForm() {
  const [fromAddress, setFromAddress] = useState<Address>({
    name: "Patricio Sender",
    street1: "417 Montgomery St",
    city: "San Francisco",
    state: "CA",
    zip: "94104",
  });

  const [toAddress, setToAddress] = useState<Address>({
    name: "Patricio Receiver",
    street1: "1600 Pennsylvania Ave NW",
    city: "Washington",
    state: "DC",
    zip: "20500",
  });

  const [pkg, setPkg] = useState<Package>({
    weight: "20",
    length: "20",
    width: "10",
    height: "15",
  });

  const [labelUrl, setLabelUrl] = useState<string | null>(null);
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLabelUrl(null);
    setTrackingCode(null);

    try {
      const res = await fetch("/api/ship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromAddress, toAddress, pkg }),
      });

      if (!res.ok) throw new Error("Failed to generate label");

      const data = await res.json();
      setLabelUrl(data.labelUrl);
      setTrackingCode(data.trackingCode || "N/A");
      setIsModalOpen(true);
    } catch (err) {
      console.error(err);
      alert("Error generating label. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTracking = async () => {
    if (!trackingCode) return;
    await navigator.clipboard.writeText(trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    if (!labelUrl) return;
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>Print Label</title></head>
          <body style="margin:0; text-align:center;">
            <img src="${labelUrl}" style="max-width:100%; height:auto;" />
            <script>
              window.onload = function() {
                window.print();
                window.onafterprint = function() { window.close(); }
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-200 flex flex-col items-center p-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-8 animate-fadeIn">
        USPS Shipping Label
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8 space-y-8"
      >
        <section>
          <h2 className="text-xl font-semibold mb-4 text-blue-800">From Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["name", "street1", "city", "state", "zip"].map((field) => (
              <input
                key={field}
                type={field === "zip" ? "number" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={fromAddress[field as keyof Address]}
                onChange={(e) =>
                  setFromAddress({ ...fromAddress, [field]: e.target.value })
                }
                className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-blue-800">To Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["name", "street1", "city", "state", "zip"].map((field) => (
              <input
                key={field}
                type={field === "zip" ? "number" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={toAddress[field as keyof Address]}
                onChange={(e) =>
                  setToAddress({ ...toAddress, [field]: e.target.value })
                }
                className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-4 text-blue-800">Package Details</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["weight", "length", "width", "height"].map((field) => (
              <input
                key={field}
                type="number"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={pkg[field as keyof Package]}
                onChange={(e) => setPkg({ ...pkg, [field]: e.target.value })}
                className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            ))}
          </div>
        </section>
        <div className="w-full flex justify-center">
        <Button
          type="submit"
          disabled={loading}
          className={`w-96 cursor-pointer flex justify-center items-center space-x-3 text-xl px-8 py-4 rounded-xl font-bold text-white
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            }
          `}
        >
          <Printer className="h-6 w-6" />
          <span>{loading ? "Generating..." : "Generate Label"}</span>
        </Button>
        </div>

      </form>

      <Dialog open={isModalOpen} onOpenChange={() => setIsModalOpen(false)}>
        <DialogContent className="max-w-2xl max-h-[600px] flex flex-col">
          <DialogHeader>
            <DialogTitle>Shipping Label</DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-auto space-y-4 p-2">
            {trackingCode && (
              <div>
                <span className="font-mono">Tracking Number</span>
                <div className="flex items-center justify-between p-2 border rounded-md">
                  <span className="font-mono">{trackingCode}</span>
                  <Button variant="ghost" size="icon" onClick={handleCopyTracking}>
                    <Copy className="h-5 w-5" />
                  </Button>
                  {copied && <span className="text-sm text-green-600 ml-2">Copied!</span>}
                </div>
              </div>
            )}

            {labelUrl && (
              <div className="flex justify-center">
                <img
                  src={labelUrl}
                  alt="Shipping Label"
                  className="border shadow max-h-[400px] object-contain"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end border-t p-2 bg-white">
            <Button
              onClick={handlePrint}
              className="bg-gradient-to-r cursor-pointer from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-lg hover:shadow-2xl"
            >
              <Printer className="mr-2 h-5 w-5" />
              Print
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease forwards; }
      `}</style>
    </main>
  );
}
