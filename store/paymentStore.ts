import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PaymentStatus, Transaction } from "@/types";

interface PaymentStore {
  status: PaymentStatus;
  currentTransactionId: string | null;
  attemptCount: number;
  failureReason: string | null;
  transactions: Transaction[];

  setStatus: (status: PaymentStatus) => void;
  setTransactionId: (id: string) => void;
  incrementAttempt: () => void;
  resetAttempts: () => void;
  setFailureReason: (reason: string | null) => void;
  addTransaction: (tx: Transaction) => void;
  resetPayment: () => void;
}

export const usePaymentStore = create<PaymentStore>()(
  persist(
    (set) => ({
      status: "idle",
      currentTransactionId: null,
      attemptCount: 0,
      failureReason: null,
      transactions: [],

      setStatus: (status) => set({ status }),
      setTransactionId: (id) => set({ currentTransactionId: id }),
      incrementAttempt: () =>
        set((state) => ({ attemptCount: state.attemptCount + 1 })),
      resetAttempts: () => set({ attemptCount: 0 }),
      setFailureReason: (reason) => set({ failureReason: reason }),
      addTransaction: (tx) =>
        set((state) => ({
          transactions: [tx, ...state.transactions],
        })),
      resetPayment: () =>
        set({
          status: "idle",
          currentTransactionId: null,
          attemptCount: 0,
          failureReason: null,
        }),
    }),
    {
      name: "payment-storage",
      partialize: (state) => ({ transactions: state.transactions }),
    }
  )
);
