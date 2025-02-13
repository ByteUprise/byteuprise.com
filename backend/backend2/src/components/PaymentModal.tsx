"use client";

import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button"; // Import the Button component
import { cn } from "@/lib/utils";
import Image from "next/image";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: {
    name: string;
    price: number;
    period: string;
  };
}

export const PaymentModal = ({ isOpen, onClose, plan }: PaymentModalProps) => {
  const [selectedMethod, setSelectedMethod] = React.useState<string>("");

  const paymentMethods = [
    {
      id: "credit-card",
      name: "Credit Card",
      description: "Pay with your credit card",
      logo: "/credit-card-logo.png",
    },
    {
      id: "paypal",
      name: "PayPal",
      description: "Pay with your PayPal account",
      logo: "/paypal-logo.png",
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-zinc-900 rounded-lg p-6 max-w-md w-full">
        <h2 className="text-lg font-medium text-white">Payment for {plan.name}</h2>
        <p className="text-sm text-zinc-400 mt-2">Price: €{plan.price}/{plan.period}</p>

        <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod} className="mt-6 grid gap-4">
          {paymentMethods.map((method) => (
            <Label
              key={method.id}
              className={cn(
                "flex items-center justify-between px-4 py-3 border rounded-lg cursor-pointer transition-colors",
                selectedMethod === method.id
                  ? "border-blue-600 bg-blue-600/10"
                  : "border-zinc-800 hover:border-zinc-700"
              )}
            >
              <div className="flex items-center gap-4">
                <RadioGroupItem value={method.id} className="border-zinc-700" />
                <div className="space-y-1">
                  <div className="font-medium">{method.name}</div>
                  <div className="text-sm text-zinc-400">{method.description}</div>
                </div>
              </div>
              <div className="h-8 w-20 relative">
                <Image
                  src={method.logo ?? "/placeholder.svg"}
                  alt={method.name}
                  fill
                  className="object-contain"
                />
              </div>
            </Label>
          ))}
        </RadioGroup>

        <div className="mt-6 flex justify-end gap-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => alert("Payment successful!")}>Confirm Payment</Button>
        </div>
      </div>
    </div>
  );
};