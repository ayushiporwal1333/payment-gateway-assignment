"use client";
import { useState } from "react";
import { CardInput } from "@/components/CardInput";
import { CardPreview } from "@/components/CardPreview";
import { StatusScreen } from "@/components/StatusScreen";
import { TransactionHistory } from "@/components/TransactionHistory";
import { usePayment } from "@/hooks/usePayment";
import { usePaymentStore } from "@/store/paymentStore";
import { CardFormData } from "@/types";

const EMPTY_FORM: CardFormData = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

export default function PaymentPage() {
  const [formData, setFormData] = useState<CardFormData>(EMPTY_FORM);
  const { transactions } = usePaymentStore();
  const {
    status,
    attemptCount,
    failureReason,
    MAX_ATTEMPTS,
    canRetry,
    submitPayment,
    retry,
    startNewPayment,
  } = usePayment();

  const isIdle = status === "idle";
  const isProcessing = status === "processing";
  const showForm = isIdle || isProcessing;

  function handleFormChange(data: CardFormData) {
    setFormData(data);
  }

  function handleSubmit(data: CardFormData) {
    setFormData(data);
    submitPayment(data);
  }

  function handleRetry() {
    retry(formData);
  }

  function handleNewPayment() {
    setFormData(EMPTY_FORM);
    startNewPayment();
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-center mb-8">Secure Payment</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <CardPreview formData={formData} />

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <CardInput
                  onChange={handleFormChange}
                  onSubmit={handleSubmit}
                  isProcessing={isProcessing}
                  attemptCount={attemptCount}
                  maxAttempts={MAX_ATTEMPTS}
                />
              </div>
            )}

            {!showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <StatusScreen
                  status={status}
                  failureReason={failureReason}
                  attemptCount={attemptCount}
                  maxAttempts={MAX_ATTEMPTS}
                  canRetry={canRetry}
                  onRetry={handleRetry}
                  onNewPayment={handleNewPayment}
                />
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <TransactionHistory transactions={transactions} />
          </div>
        </div>
      </div>
    </main>
  );
}
