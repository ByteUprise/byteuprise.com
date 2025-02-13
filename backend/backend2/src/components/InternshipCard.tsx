"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { PaymentModal } from "./PaymentModal";

interface InternshipCardProps {
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: number;
  features: string[];
  featured?: boolean;
}

export function InternshipCard({
  title,
  company,
  location,
  duration,
  stipend,
  features,
  featured,
}: InternshipCardProps) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  return (
    <>
      <div className="relative p-6 bg-zinc-800 rounded-lg border border-zinc-700 shadow-lg hover:shadow-xl transition-shadow">
        {featured && (
          <div className="absolute -top-2 right-4 bg-white text-black px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </div>
        )}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-white">{title}</h3>
            <p className="text-sm text-zinc-400">{company} • {location}</p>
            <div className="mt-2 flex items-baseline">
              <span className="text-5xl font-bold tracking-tight text-white">€{stipend}</span>
              <span className="ml-1 text-sm font-medium text-zinc-400">/{duration}</span>
            </div>
          </div>
          <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => setShowPaymentModal(true)}>
            Apply Now
          </Button>
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-zinc-400" />
                <span className="text-sm text-zinc-300">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        plan={{ name: title, price: stipend, period: duration }}
      />
    </>
  );
}