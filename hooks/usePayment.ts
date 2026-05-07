"use client";
import { usePaymentStore } from "@/store/paymentStore";
import { CardFormData, Transaction } from "@/types";
import { getLastFour } from "@/utils/cardUtils";

export function usePayment() {
  const {
    status,
    attemptCount,
    currentTransactionId,
    failureReason,
    setStatus,
    setTransactionId,
    incrementAttempt,
    setFailureReason,
    addTransaction,
    resetPayment,
  } = usePaymentStore();

  const MAX_ATTEMPTS = 3;

  async function submitPayment(formData: CardFormData) {
    let txId = currentTransactionId;
    if (!txId) {
      txId = crypto.randomUUID();
      setTransactionId(txId);
    }

    incrementAttempt();
    setStatus("processing");
    setFailureReason(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          transactionId: txId,
          cardholderName: formData.cardholderName,
          cardNumber: getLastFour(formData.cardNumber),
          amount: parseFloat(formData.amount),
          currency: formData.currency,
          attemptNumber: attemptCount + 1,
        }),
      });

      clearTimeout(timeoutId);

      const data = await response.json();

      const tx: Transaction = {
        id: txId,
        amount: parseFloat(formData.amount),
        currency: formData.currency,
        status: data.success ? "success" : "failed",
        timestamp: new Date().toISOString(),
        failureReason: data.error,
        cardholderName: formData.cardholderName,
        lastFourDigits: getLastFour(formData.cardNumber),
      };

      addTransaction(tx);

      if (data.success) {
        setStatus("success");
      } else {
        setStatus("failed");
        setFailureReason(data.error ?? "Payment declined");
      }
    } catch (err) {
      clearTimeout(timeoutId);

      const isTimeout = (err as Error).name === "AbortError";

      const tx: Transaction = {
        id: txId,
        amount: parseFloat(formData.amount),
        currency: formData.currency,
        status: "timeout",
        timestamp: new Date().toISOString(),
        failureReason: "Request timed out",
        cardholderName: formData.cardholderName,
        lastFourDigits: getLastFour(formData.cardNumber),
      };

      addTransaction(tx);
      setStatus(isTimeout ? "timeout" : "failed");
      setFailureReason(isTimeout ? "Request timed out" : "Network error");
    }
  }

  function retry(formData: CardFormData) {
    if (attemptCount >= MAX_ATTEMPTS) return;
    submitPayment(formData);
  }

  function startNewPayment() {
    resetPayment();
  }

  return {
    status,
    attemptCount,
    failureReason,
    MAX_ATTEMPTS,
    canRetry: attemptCount < MAX_ATTEMPTS,
    submitPayment,
    retry,
    startNewPayment,
  };
}
