"use client";
import { PaymentStatus } from "@/types";
import { CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react";

interface Props {
  status: PaymentStatus;
  failureReason: string | null;
  attemptCount: number;
  maxAttempts: number;
  canRetry: boolean;
  onRetry: () => void;
  onNewPayment: () => void;
}

export function StatusScreen({
  status,
  failureReason,
  attemptCount,
  maxAttempts,
  canRetry,
  onRetry,
  onNewPayment,
}: Props) {
  if (status === "processing") {
    return (
      <div className="text-center py-12" role="status" aria-live="polite">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-lg font-semibold">Processing Payment…</p>
        <p className="text-gray-500 text-sm mt-1">
          Attempt {attemptCount} of {maxAttempts}
        </p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="text-center py-12" role="status">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <p className="text-xl font-bold text-green-600">Payment Successful!</p>
        <p className="text-gray-500 mt-2">
          Your transaction has been processed.
        </p>
        <button
          onClick={onNewPayment}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg"
          autoFocus
        >
          Make Another Payment
        </button>
      </div>
    );
  }

  if (status === "failed" || status === "timeout") {
    return (
      <div className="text-center py-12" role="alert">
        {status === "timeout" ? (
          <Clock className="w-16 h-16 text-orange-500 mx-auto mb-4" />
        ) : (
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        )}
        <p className="text-xl font-bold text-red-600">
          {status === "timeout" ? "Payment Timed Out" : "Payment Failed"}
        </p>
        <p className="text-gray-500 mt-2">
          {failureReason ?? "Something went wrong. Please try again."}
        </p>
        <p className="text-sm text-gray-400 mt-1">
          Attempt {attemptCount} of {maxAttempts}
        </p>

        <div className="flex justify-center gap-3 mt-6">
          {canRetry ? (
            <button
              onClick={onRetry}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg"
              autoFocus
            >
              <RefreshCw className="w-4 h-4" />
              Retry Payment
            </button>
          ) : (
            <p className="text-red-500 font-semibold">
              Maximum attempts reached. Please start a new payment.
            </p>
          )}
          <button
            onClick={onNewPayment}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return null;
}
